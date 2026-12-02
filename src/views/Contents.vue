<template>
  <v-container class="pt-4 pb-16 mb-4" v-scroll="onScroll">
    
    <div class="h-56">
      <div id="finder" class="find-container" v-bind:class="{ sticked: finderSticked }">
        <div class="container">
          <v-toolbar
            flat
            outlined
            rounded
            :height="finderHeight"
            class="rounded-pill find-toolbar nob-dark"
          >
            <v-text-field
              v-model="q"
              label="Szukaj w tytule"
              solo
              flat
              hide-details
              prepend-inner-icon="search"
              clearable
            ></v-text-field>
            <v-divider
              class="mx-4"
              vertical
            ></v-divider>
            <v-text-field
              v-model="id"
              label="ID"
              solo
              flat
              hide-details
              clearable
            ></v-text-field>
            <v-divider
              class="mx-4"
              vertical
            ></v-divider>
            <v-autocomplete
              v-model="filters.id_tag"
              item-text="title"
              item-value="id"
              :loading="tagLoading"
              :items="tagItems"
              :search-input.sync="searchTag"
              cache-items
              flat
              hide-no-data
              hide-details
              label="Tag"
              prepend-inner-icon="tag"
              solo
              clearable
            ></v-autocomplete>
            <v-divider
              class="mx-4"
              vertical
            ></v-divider>
            <v-select
              :items="config.langs"
              item-text="title"
              item-value="id"
              v-model="filters.id_lang"
              @change="changeLang"
              label="Język"
              solo
              flat
              hide-details
              dense
            ></v-select>
            <v-divider
              class="ml-4"
              vertical
            ></v-divider>
            <!--<v-select
              :items="config.categories"
              item-text="title"
              item-value="id"
              v-model="filters.id_category"
              label="Kategoria"
              solo
              flat
              hide-details
              dense
            ></v-select>
            <v-divider
              class="mx-4"
              vertical
            ></v-divider>-->
            
            <v-btn icon class="ml-1 btn-primary" @click="addItem({id:0})">
              <v-icon color="#ffffff">add</v-icon>
            </v-btn>
          </v-toolbar>
        </div>
      </div>
    </div>

    <v-toolbar
      flat
      class="filter-toolbar nobg-dark my-2  h-56"
    >
      <!--<v-select
        v-model="filters.state"
        :items="config.contentsStates"
        item-text="title"
        item-value="id"
        placeholder="Status"
        clearable
        dense
        outlined
        rounded
        hide-details
        class="mr-2 state-select"
      ></v-select>-->
      <v-chip
        v-for="(item) in importantTags"
        :key="item.id"
        :color="(filters.id_tag == item.id) ? 'primary' : ''"
        @click="filters.id_tag == item.id ? filters.id_tag = null : filters.id_tag = item.id"
        class="mr-1"
        
      >
        <v-icon v-if="item.icon" left>
          {{item.icon}}
        </v-icon>
        {{item.title}}
      </v-chip>
      
      <v-spacer></v-spacer>
    </v-toolbar>

    <v-card
      outlined
      class="nobg-dark pb-1"
    >
      <v-data-table
        :headers="headers"
        :items="items"
        :items-per-page="itemsPerPage"
        :options.sync="options"
        :page.sync="page"
        :server-items-length="totalItems"
        hide-default-footer
        :loading="loading"
        loading-text="Pobieram dane..."
        @page-count="pageCount = $event"
        class="nobg-dark"
        @click:row="editItem"
      >
        <template v-slot:item.image_url="{ item }">
          <img v-if="item.image_url" :src="imageServer + item.image_url" loading="lazy" class="thu" />
        </template>
        <template v-slot:item.id="{ item }">
          {{ item.id }}
        </template>
        <template v-slot:item.title="{ item }">
          {{ item.title }}
          <v-chip v-if="item.ord == 3" class="mx-1 primary" small >Przypięty</v-chip>
        </template>
        <template v-slot:item.id_article="{ item }">
          <v-chip v-if="item.id_article" small ><v-icon small left>event</v-icon>{{ item.id_article }}</v-chip>
        </template>
        <template v-slot:item.state="{ item }">
          <v-chip v-if="item.state == 1 && item.archiving_date && item.archive <= 0" color="red" text-color="white" small >Archiwum</v-chip>
          <v-chip v-else-if="item.state == 2" small>{{ contentsStates[item.state].title }}</v-chip>
          <span v-else>{{ (item.state) ? contentsStates[item.state].title : '' }}</span>
        </template>
        <template v-slot:item.actions="{ item }">
          <v-btn
            v-if="filters.id_tag"
            icon
            @click="moveUp(item.id)"
            class="move"
          >
            <v-icon>
              arrow_upward
            </v-icon>
          </v-btn>
          <v-btn
            v-if="filters.id_tag"
            icon
            @click="moveDown(item.id)"
            class="move"
          >
            <v-icon>
              arrow_downward
            </v-icon>
          </v-btn>
        </template>
        <template v-slot:no-data>
          Nic nie znaleziono
        </template>
      </v-data-table>

      <div v-if="pageCount > 1" class="paginate-bar py-1" v-bind:class="{ sticked: finderSticked }">
        <v-pagination
          v-model="page"
          :length="pageCount"
          total-visible="10"
        ></v-pagination>
      </div>
    </v-card>

  </v-container>
</template>

<script>
  import cms from '../api/cms';
  import { mapGetters, mapActions } from 'vuex'
  export default {
    name: 'Contents',
    data: () => ({
      tableName: 'contents',
      results: [], 
      totalItems: 0,
      itemsPerPage: 50,
      page: 1,
      pageCount: 0,

      loading: false,
      //editDialog: false,
      //editId: 0,

      //finder bar stick
      finderTop: 0,
      finderSticked: false,

      //filters
      options: {},
      filters: {
        id_category: '',
        q: '',
        ord: '',
        state: '',
        id_user: '',
        id_tag: null,
        affiliate_url: '',
        id_lang: 1,
        id: ''
      },
      
      //title ajax find
      q: '',
      qTimeout: null,

      //tag autocomplete
      tagLoading: false,
      tagItems: [],
      searchTag: null,

      id: '',
      idTimeout: null,

      //table
      headers: [
        { text: 'Obrazek',  align: 'start', sortable: false, value: 'image_url' },
        { text: 'ID', align: 'start', sortable: true, value: 'id' },
        { text: 'Tytuł', align: 'start', sortable: true, value: 'title' },
        { text: 'Terminarz', align: 'center', sortable: true, value: 'id_article', width: '120'  },
        { text: 'Archiwizacja', align: 'start', sortable: true, value: 'archiving_date', width: '120'  },
        { text: 'Aktualizacja', align: 'start', sortable: true, value: 'update_time' },
        { text: 'Status', align: 'start', value: 'state' },
        { text: '', align: 'end', value: 'actions', sortable: false, width: '110' }
      ],
    }),
    computed: {
      ...mapGetters('config', ['getImportantTags', 'config', 'contentsStates']),
      finderHeight() {
        return (this.finderSticked) ? 64 : 56
      },
      items() {
        return this.results
      },
      itemsTotal() {
        return this.totalItems
      },
      countItems() {
        return this.items.length
      },
      imageServer() {
        return (this.filters.id_category == 1 || this.filters.id_category == 3) ? this.config.serverUrl + '/thumbs/180x120/' : this.config.serverUrl + '/thumbs/60x60/'
      },
      importantTags() {
        return this.getImportantTags(this.filters.id_lang)
      }
    },
    mounted() {
      this.stickFinderInit();
      //this.getItems();
    },
    watch: {
      options: {
        handler () {
          this.getItems()
        },
        deep: true
      },
      filters: {
        handler () {
          if (this.options.page == 1) {
            //console.log('page=1');
            this.getItems();
            //this.options.page = 1;
          } else {
            console.log('page!=1');
            //this.options.page = 1;
            this.page = 1;
          }
        },
        deep: true,
      },
      q(newVal) {
        if (this.qTimeout) {
          clearTimeout(this.qTimeout);
        }
        this.qTimeout = setTimeout(() => {
          this.filters.q = newVal
        }, 500);
      },
      id(newVal) {
        if (this.idTimeout) {
          clearTimeout(this.idTimeout);
        }
        this.idTimeout = setTimeout(() => {
          this.filters.id = newVal
        }, 500);
      },
      searchTag (val) {
        val && val !== this.filters.id_tag && this.findTag(val)
      },
    },
    methods: {
      ...mapActions('config', ['getConfig']),
      getItems() {
        this.loading = true;
        let params = {...this.options, ...this.filters};
        cms.getItems(this.tableName, params)
        .then(response => {
          if (response.results) {
            this.results = response.results;
            this.totalItems = response.totalItems;
          } else {
            this.results = [];
            this.totalItems = 0;
            if (response.error == 403) {
              this.$router.push({ path: '/login' })
            }
          }
          this.loading = false;
        });
      },
      editItem(item,x,y) {
        //this.editId = id;
        //this.editDialog = true;
        if (!y.target.classList.contains("v-icon")) {
          let id = item.id;

          let editRoute = this.$router.resolve({ 
            name: 'Artykuł',
            params: { id: id },
          });

          let url = editRoute.href;
          if (id == 0) { url += '?id_category=' + this.filters.id_category; }
          
          window.open(url, '_blank');
        }
      },
      addItem(item) {
        let id = item.id;

        let editRoute = this.$router.resolve({ 
          name: 'Artykuł',
          params: { id: id },
        });

        let url = editRoute.href;
        if (id == 0) { url += '?id_category=' + this.filters.id_category; }
        
        window.open(url, '_blank');
      },
      moveUp(id) {
        console.log()
        cms.moveUpItem(id, this.filters.id_tag)
        .then(response => {
          console.log(response);
          this.getItems();
        });
      },
      moveDown(id) {
        cms.moveDownItem(id, this.filters.id_tag)
        .then(response => {
          console.log(response);
          this.getItems();
        });
      },
      editUpdated() {
        this.editDialog = false;
        this.getItems();
      },
      stickFinderInit() {
        const finder = document.getElementById("finder");
        var rect = finder.getBoundingClientRect(),
        scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        this.finderTop = rect.top + scrollTop;
      },
      onScroll () {
        let scrollT = window.pageYOffset || document.documentElement.scrollTop;
        if (scrollT > this.finderTop) {
          this.finderSticked = true;
        } else {
          this.finderSticked = false;
        }
      },
      /*toggleSponsored() {
        this.filters.ord = (this.filters.ord == 2) ? '' : 2
      },
      toggleAffiliated() {
        this.filters.affiliate_url = (this.filters.affiliate_url == 1) ? '' : 1
      },*/
      findTag(q) {
        this.tagLoading = true;
        cms.autocomplete('tags', q)
        .then(response => {
          if (response) {
            this.tagItems = response;
          }
          this.tagLoading = false;
        });
      },
      changeLang() {
        this.getConfig();
      }
    }
  }
</script>

<style>
  .v-btn.btn-primary {
    background-color: #1976d2;
    color: #fff;
  }
  .v-data-table tbody tr {
    cursor: pointer;
  }
  .move {
    opacity: 0.3;
  }
  tr:hover .move {
    opacity: 1;
  }
  .badg {
    display: inline-block;
    min-width: 16px;
    padding: 2px 4px;
    border-radius: 16px;
    background-color: rgba(255,255,255,0.4);
    /*color: #fff;*/
    line-height: 1;
    text-align: center;
  }
  .ch-r {
    padding-right: 4px;
  }
  .ch-r .v-chip__content {
    gap: 6px;
  }
</style>