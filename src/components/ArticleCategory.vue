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
      @click="() => updateCategoryHandler(item.id)"
      small
    >
      {{ item.title }}
    </v-chip>
    <v-tooltip bottom>
      <template v-slot:activator="{ on, attrs }">
        <v-icon
          v-bind="attrs"
          v-on="on"
          small
        >
          question_mark
        </v-icon>
      </template>
      <span>Wypełniona kategoria wydarzenia z datą/godziną <br />poprawi eksport wydarzeń dla agentów AI, <br />kalendarzy, agregatorów wydarzeń itp.</span>
    </v-tooltip>
  </v-row>
</template>

<script>
  export default {
    props: {
      id_category: 0
    },
    data: () => ({
      categories: [
        { id: 0, title: 'Inne wydarzenie' },
        { id: 1, title: 'Wystawa' },
        { id: 2, title: 'Warsztaty' },
        { id: 3, title: 'Wydarzenie filmowe' }
      ]
    }),
    methods: {
      updateCategoryHandler(value) {
        this.$emit('update-category', value);
      }
    }
  }
</script>