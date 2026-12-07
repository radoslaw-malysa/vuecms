<template>
  <div class="w-100 ed-calendar mb-2">
    <v-select
      name="event_type"
      :items="eventTypes"
      item-text="title"
      item-value="id"
      @input="updateEventTypeHandler"
      :value="event_type"
      placeholder="Dodaj do terminarza"
      xsolo
      outlined
      rounded
      dense
      hide-details
      prepend-inner-icon="event"
      class="cursor-pointer mb-4"
    ></v-select>

    <div v-if="event_type == 4">
      <v-row
        v-for="(item) in items"
        :key="item.id"
        dense
        align="start"
      >
        <v-col cols="12" sm="3">
          <label>Data wydarzenia</label>
          <v-text-field
            v-model="item.event_date"
            type="date"
            outlined
            rounded
            dense
            hide-details="auto"
          />
        </v-col>
        <v-col cols="12" sm="2">
          <label>Godzina</label>
          <v-text-field
            v-model="item.event_time"
            type="time"
            outlined
            rounded
            dense
            hide-details="auto"
          />
        </v-col>
      </v-row>
    </div>

    <div v-if="event_type == 5">
      <v-row
        v-for="(item) in items"
        :key="item.id"
        dense
        align="start"
      >
        <v-col cols="12" sm="3">
          <label>Data wydarzenia</label>
          <v-text-field
            v-model="item.event_date"
            type="date"
            outlined
            
            dense
            hide-details="auto"
          />
        </v-col>
        <v-col cols="12" sm="2">
          <label>Godzina</label>
          <v-text-field
            v-model="item.event_time"
            type="time"
            outlined
            dense
            hide-details="auto"
          />
        </v-col>
        <v-col cols="12" sm="1"></v-col>
        <v-col cols="12" sm="3">
          <label>Data zakończenia</label>
          <v-text-field
            v-model="item.event_end_date"
            type="date"
            outlined
            
            dense
            hide-details="auto"
          />
        </v-col>
      </v-row>
    </div>
  </div>
</template>

<script>
export default {
  name: 'EventType',
  props: {
    event_type: 0
  },
  data: () => ({
    items: [{
      id: 0,
      event_date: '',
      event_time: '',
      event_end_date: ''
    }],
    eventTypes: [
      { id: 0, title: 'Wybierz rodzaj wydarzenia' },
      { id: 1, title: 'Film' },
      { id: 2, title: 'Wydarzenie filmowe' },
      { id: 3, title: 'Wystawa' },
      { id: 4, title: 'Warsztaty' },
      { id: 5, title: 'Inne wydarzenie' }
    ],
  }),
  methods: {
    updateEventTypeHandler(value) {
      this.$emit('update-event-type', value);
    }
  }
}
</script>

<style scoped>
.cursor-pointer {
  cursor: pointer;
}
.ed-calendar label {
  font-size: 14px;
  font-weight: 600;
  color: rgba(0,0,0,0.6);
}
</style>