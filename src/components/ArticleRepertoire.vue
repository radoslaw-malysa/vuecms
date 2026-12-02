<template>
  <v-dialog v-model="dialog" scrollable persistent max-width="600px">
    <v-card>
      <v-card-title class="justify-space-between">
        <span class="headline">Wstaw artykuł do terminarza</span>
        <v-btn text icon @click="$emit('close-edit')">
          <v-icon>close</v-icon>
        </v-btn>
      </v-card-title>
      <v-divider></v-divider>
      <v-card-text class="py-4">
        
        <v-form ref="form" v-model="isFormValid">
          <v-alert
            v-if="items.length === 0"
            dense
            text
            type="info"
            class="mb-0"
          >
            <div class="d-flex align-center justify-space-between flex-wrap">
              <span>Terminarz jest pusty</span>
              <v-btn
                v-if="!disabled && !readonly"
                depressed
                
                small
                color="primary"
                @click="addBroadcast()"
              >
                Dodaj termin
              </v-btn>
            </div>
          </v-alert>

          <v-row
            v-if="items.length > 0"
            dense
            align="start"
          >
            <v-col cols="12" sm="1">
              <v-btn
                icon
                small
                @click="sortChronologically"
              >
                <v-icon small>swap_vert</v-icon>
              </v-btn>
            </v-col>
            <v-col cols="12" sm="4">Data wydarzenia</v-col>
            <v-col cols="12" sm="4">Godzina</v-col>
            <v-col cols="12" sm="1">Bilety</v-col>
            <v-col cols="12" sm="auto"></v-col>
          </v-row>

          <v-row
            v-for="(item, index) in items"
            :key="item._uid + item.id"
            dense
            align="start"
            class="mb-1"
          >
            <v-col
              cols="12"
              sm="1"
              class="d-none d-sm-flex align-center pt-3 pr-2"
            >
              <span class="text-caption grey--text font-weight-medium">
                #{{ index + 1 }}
              </span>
            </v-col>

            <v-col cols="12" sm="4">
              <v-text-field
                :ref="'dateInput_' + item._uid + item.id"
                v-model="item.event_date"
                type="date"
                outlined
                dense
                hide-details="auto"
                :min="minDate || undefined"
                :disabled="disabled || item.event_id > 0"
                :readonly="readonly"
                :rules="dateRules"
                :error-messages="getDuplicateErrors(item)"
                @input="emitChange"
              />
            </v-col>

            <v-col cols="12" sm="4">
              <v-text-field
                v-model="item.event_time"
                type="time"
                outlined
                dense
                hide-details="auto"
                :disabled="disabled || item.event_id > 0"
                :readonly="readonly"
                :rules="timeRules"
                :error-messages="getDuplicateErrors(item)"
                @input="emitChange"
              />
            </v-col>

            <v-col cols="12" sm="1" class="d-flex align-center justify-center items-center pt-sm-3">
              {{ (item.event_id) ? 'TAK' : 'NIE' }}
            </v-col>

            <v-col
              v-if="!disabled && !readonly"
              cols="12"
              sm="auto"
              class="d-flex align-center pt-sm-2"
            >
              <v-tooltip top>
                <template v-slot:activator="{ on, attrs }">
                  <v-btn
                    icon
                    small
                    class="mr-1"
                    v-bind="attrs"
                    v-on="on"
                    @click="duplicateBroadcast(index)"
                  >
                    <v-icon small>content_copy</v-icon>
                  </v-btn>
                </template>
                <span>Wstaw</span>
              </v-tooltip>

              <v-tooltip top>
                <template v-slot:activator="{ on, attrs }">
                  <v-btn
                    icon
                    small
                    color="error"
                    v-bind="attrs"
                    v-on="on"
                    @click="removeBroadcast(index)"
                    :disabled="item.event_id > 0"
                  >
                    <v-icon small>delete_outline</v-icon>
                  </v-btn>
                </template>
                <span>Usuń</span>
              </v-tooltip>
            </v-col>
          </v-row>


        </v-form>

      </v-card-text>
      <v-divider></v-divider>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn x-large color="secondary" text @click="$emit('close-edit')">Anuluj</v-btn>
        <v-btn x-large text color="primary" @click="saveItem" :loading="loading" :disabled="!valid || loading">Zapisz</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
import { mapGetters } from 'vuex'
import cms from '../api/cms'

let uidCounter = 0;
function nextUid() {
  uidCounter += 1;
  return `broadcast_${uidCounter}`;
}

export default {
  props: {
    id: 0, 
    dialog: false,

    minDate: {
      type: String,
      default: '',
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    readonly: {
      type: Boolean,
      default: false,
    },
  },
  data: () => ({
    tableName: 'repertoire',
    valid: true,
    loading: false,

    items: [],
    isFormValid: true,
  }),
  computed: {
    ...mapGetters('config', ['config']),

    dateRules() {
      return [
        (v) => Boolean(v) || 'Wypełnij datę',
        (v) =>
          !this.minDate ||
          !v ||
          v >= this.minDate ||
          `Date cannot be before ${this.minDate}`,
      ];
    },

    timeRules() {
      return [(v) => Boolean(v) || 'Wypełnij godzinę'];
    },

    /**
     * Counts occurrences of each non-empty date+time pair to flag duplicates.
     */
    slotCounts() {
      const counts = Object.create(null);
      this.items.forEach((item) => {
        if (item.event_date && item.event_time) {
          const key = `${item.event_date}|${item.event_time}`;
          counts[key] = (counts[key] || 0) + 1;
        }
      });
      return counts;
    },
  },
  watch: {
    dialog: function (newVal) {
      if (newVal == true) {
        if (this.id != 0) {
          this.loadItem();
        }
      } else {
        this.items = []
      }
    }
  },
  methods: {
    loadItem() {
      this.loading = true;
      cms.getRepertoire(this.id)
      .then(response => {
        if (response.items) {
          this.items = response.items.map(item => ({
            ...item,
            _uid: 0
          }));
        } else {
          this.items = []
        }
        this.loading = false;
      });
    },
    saveItem() {
      cms.update(this.tableName, this.id, this.items)
      .then(response => {
        if (response.success == 1) {
          if (response.has_schedule > 0) {
            this.$emit('schedule-on', response.has_schedule);
          } else {
            this.$emit('schedule-on', 0);
          }
          this.$emit('close-edit');
        } else {
          this.$store.commit('snack/open', {text: (response.message) ? response.message : 'Nie udało się zapisać zmian', color: 'error'});
        }
      });
    },

    isSameSchedule(propList, localList) {
      if (propList.length !== localList.length) {
        return false;
      }
      return propList.every((item, idx) => {
        const local = localList[idx];
        return (
          item.id === local.id &&
          (item.event_date || '') === local.event_date &&
          (item.event_time || '') === local.event_time
        );
      });
    },

    getDuplicateErrors(item) {
      if (!item.event_date || !item.event_time) {
        return [];
      }
      const key = `${item.event_date}|${item.event_time}`;
      return this.slotCounts[key] > 1 ? ['Powtórzone data i czas'] : [];
    },

    addBroadcast(initial = {}) {
      const uid = nextUid();
      this.items.push({
        _uid: uid,
        id: '',
        event_date: initial.event_date || '',
        event_time: initial.event_time || '',
        event_id: 0
      });
      this.emitChange();

      // Auto-focus the newly added row's date field for fast inline entry
      this.$nextTick(() => {
        const ref = this.$refs[`dateInput_${uid}`];
        if (ref && ref[0]) {
          ref[0].focus();
        }
      });
    },

    duplicateBroadcast(index) {
      const source = this.items[index];
      const uid = nextUid();
      this.items.splice(index + 1, 0, {
        _uid: uid,
        id: '',
        event_date: source.event_date,
        event_time: '', //source.event_time
        event_id: 0
      });
      this.emitChange();

      this.$nextTick(() => {
        const ref = this.$refs[`dateInput_${uid}`];
        if (ref && ref[0]) {
          ref[0].focus();
        }
      });
    },

    removeBroadcast(index) {
      this.items.splice(index, 1);
      this.emitChange();
    },

    sortChronologically() {
      this.items.sort((a, b) => {
        const aVal = `${a.event_date || '9999-99-99'} ${a.event_time || '99:99'}`;
        const bVal = `${b.event_date || '9999-99-99'} ${b.event_time || '99:99'}`;
        return aVal.localeCompare(bVal);
      });
      this.emitChange();
    },

    emitChange() {
      const payload = this.items.map((item) => ({
        ...(item.id !== undefined ? { id: item.id } : {}),
        event_date: item.event_date,
        event_time: item.event_time,
      }));
      this.$emit('input', payload);
    },

    /**
     * Public method for parent forms to trigger validation before saving.
     */
    validate() {
      return this.$refs.form ? this.$refs.form.validate() : true;
    },

    resetValidation() {
      if (this.$refs.form) {
        this.$refs.form.resetValidation();
      }
    },

  }
}
</script>