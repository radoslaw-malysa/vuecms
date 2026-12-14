<template>
  <v-row
    justify="start"
    align="center"
    class="pb-4"
  >
    <v-chip
      class="ma-1"
      v-for="(item) in categories"
      :key="item.id"
      :color="item.id == id_category ? 'primary' : ''"
      @click="id_category = item.id"
      small
    >
      {{ item.title }}
    </v-chip>
  </v-row>
</template>

<script>
  export default {
    data: () => ({
      id_category: 0,
      categories: [
        { id: 0, title: 'Inne wydarzenie' },
        { id: 1, title: 'Wystawa' },
        { id: 2, title: 'Warsztaty' },
        { id: 3, title: 'Wydarzenie filmowe' },
        { id: 4, title: 'Film' }
      ]
    }),
    methods: {
      updateCategoryHandler(value) {
        this.$emit('update-category', value);
      }
    }
  }
</script>