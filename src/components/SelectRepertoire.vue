<template>
  <v-dialog v-model="dialog" scrollable persistent max-width="500px">
    <v-card>
      <v-card-title class="justify-space-between">
        <span class="headline">Pokaż bilety</span>
        <v-btn text icon @click="$emit('close-edit')">
          <v-icon>close</v-icon>
        </v-btn>
      </v-card-title>
      <v-divider></v-divider>
      <v-card-text class="pb-0">
        <v-form
          ref="form"
          v-model="valid"
        >
          <v-list>
            <v-list-item
              v-for="item in items"
              :key="item.movie_id"
              
              @click="()=>{}"
            >
              <v-checkbox
                v-model="item.active"
                hide-details
                :label="item.movie_title"
                class="pt-0 mt-0 w-100"
              ></v-checkbox>
            </v-list-item>
          </v-list>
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
import slugify from '../api/slugify'

export default {
  props: ['id', 'dialog'],
  data: () => ({
    tableName: 'content-repertoire',
    valid: true,
    loading: false,
    items: []
  }),
  computed: {
    ...mapGetters('config', ['config']),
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
          this.items = response.items;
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
          if (response.has_tickets > 0) {
            this.$emit('tickets-on');
          } else {
            this.$emit('tickets-off');
          }
          this.$emit('close-edit');
        } else {
          this.$store.commit('snack/open', {text: (response.message) ? response.message : 'Nie udało się zapisać zmian', color: 'error'});
        }
      });
    }
  }
}
</script>