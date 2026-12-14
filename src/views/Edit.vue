<template>
  <v-container fluid class="d-flex justify-center pt-0 pb-0 relative">
    <v-btn
      large
      fab
      icon            
      @click="abort"
      class="abort-btn"
      title="Anuluj zmiany i zamknij"
    >
      <v-icon>arrow_back</v-icon>
    </v-btn>
    <form id="form-contents" action="" method="post" class="d-flex">
      <input type="hidden" name="id_source" v-model="id_source" />
      <div class="ed d-inline-block py-10">

        <div class="d-flex mb-6">
          <div class="ed-aside"></div>
          <div class="ed-content flex-grow-1 d-flex">
            <v-card outlined class="w-100 rounded-lg">
              <v-card-text>
                <v-container>
                <article-category :id_category="id_category" v-on:update-category="updateCategoryHandler" />

                <v-row>
                  <div>
                    <label class="lbl">Data wydarzenia</label>
                    <v-text-field
                      v-model="event_date"
                      type="date"
                      outlined
                      dense
                      hide-details="auto"
                      @input="updateArchivingDate(event_date)"
                    />
                  </div>
                  <div class="px-1">
                    <label class="lbl">Godzina</label>
                      <v-text-field 
                        placeholder="Godzina" 
                        type="time" 
                        outlined 
                        
                        dense
                        hide-details=""
                        v-model="event_time"
                        name="event_time"
                      ></v-text-field>
                  </div>
                  <div class="px-4">&nbsp;</div>
                  <div>
                    <label class="lbl">Zakończenie wydarzenia</label>
                    <v-text-field
                      v-model="event_date_end"
                      type="date"
                      outlined
                      dense
                      hide-details="auto"
                      @input="updateArchivingDateEnd(event_date_end)"
                    />
                  </div>
                </v-row>
                </v-container>
              </v-card-text>
            </v-card>

          </div>
        </div>


        <!--<div class="d-flex mb-6">
          <div class="ed-aside"></div>
          <div class="ed-content flex-grow-1 d-flex">
            <div>
              <label>Data wydarzenia</label>
              <v-menu
                ref="eventDateMenu"
                v-model="eventDateMenu"
                :close-on-content-click="false"
                :return-value.sync="event_date"
                transition="scale-transition"
                offset-y
                min-width="auto"
              >
                <template v-slot:activator="{ on, attrs }">
                  <v-text-field
                    v-model="event_date"
                    name="event_date"
                    readonly
                    outlined 
                    rounded
                    dense
                    hide-details
                    v-bind="attrs"
                    v-on="on"
                    clearable
                    clear-icon="cancel"
                  ></v-text-field>
                </template>
                <v-date-picker
                  v-model="event_date"
                  locale="pl"
                  :first-day-of-week="1"
                  no-title
                  scrollable
                  @input="eventDateMenu = false; $refs.eventDateMenu.save(event_date); updateArchivingDate(event_date)"
                >
                </v-date-picker>
              </v-menu>
            </div>
            <div class="px-1">
               <label>Godzina</label>
                <v-text-field placeholder="Godzina" type="time" 
                  outlined 
                  rounded
                  dense
                  hide-details=""
                  v-model="event_time"
                  name="event_time"
                ></v-text-field>
            </div>
            <div class="px-1 flex-grow-1">&nbsp;</div>
            <div>
              <label>Zakończenie wydarzenia</label>
              <v-menu
                ref="eventDateEndMenu"
                v-model="eventDateEndMenu"
                :close-on-content-click="false"
                :return-value.sync="event_date_end"
                transition="scale-transition"
                offset-y
                min-width="auto"
              >
                <template v-slot:activator="{ on, attrs }">
                  <v-text-field
                    v-model="event_date_end"
                    name="event_date_end"
                    rounded
                    outlined
                    hide-details
                    v-bind="attrs"
                    v-on="on"
                    dense
                    clearable
                    clear-icon="cancel"
                  ></v-text-field>
                </template>
                <v-date-picker
                  v-model="event_date_end"
                  locale="pl"
                  :first-day-of-week="1"
                  no-title
                  scrollable
                  @input="eventDateEndMenu = false; $refs.eventDateEndMenu.save(event_date_end); updateArchivingDateEnd(event_date_end)"
                >
                </v-date-picker>
              </v-menu>
            </div>
          </div>
        </div>-->
        
        <div class="d-flex">
          <div class="ed-aside">
            &nbsp;
          </div>
          <div class="ed-content flex-grow-1">
            <v-textarea
              name="title"
              v-model="title"
              @change="titleToSlug(false); titleToClickbait(false)"
              label="Tytuł"
              auto-grow
              rows="1"
              row-height="20"
              class="textarea-title f3-l fw7"
            ></v-textarea>
          </div>
        </div>

        <div class="d-flex">
          <div class="ed-aside relative">
            <v-btn
              icon
              x-large
              title="Slug - adres strony"
              class="absolute-top-left"
              @click="showSlug = !showSlug"
              :color="(showSlug) ? 'primary' : 'grey lighten-2'"
            >
              <v-icon>link</v-icon>
            </v-btn>
          </div>
          <div class="ed-content flex-grow-1">
            <v-expand-transition>
            <v-text-field
              name="slug"
              v-model="slug"
              label="Slug"
              v-show="showSlug"
              append-icon="sync"
              @click:append="titleToSlug(true)"
            ></v-text-field>
            </v-expand-transition>
          </div>
        </div>

        <div class="d-flex">
          <div class="ed-aside"></div>
          <div class="ed-content flex-grow-1">
            <v-textarea
              name="clickbait"
              v-model="clickbait"
              label="Clickbait"
              auto-grow
              rows="1"
              row-height="20"
              counter="76"
              class="f5-l"
            ></v-textarea>
          </div>
        </div>

        <!--<div class="d-flex mb-6">
          <div class="ed-aside"></div>
          <div class="ed-content flex-grow-1">
            <v-textarea
              name="subtitle"
              v-model="subtitle"
              label="Wprowadzenie"
              auto-grow
              rows="1"
              row-height="20"
              class="f5-l"
            ></v-textarea>
          </div>
        </div>-->

        <div class="d-flex mb-6">
          <div class="ed-aside">
          </div>
          <div class="ed-content subtitle-content editor-wrap aarticle-content article-cms flex-grow-1" style="width:750px;">
            <div class="subtitle-label" v-text="(subtitle ? 'Wprowadzenie' : '')"></div>
            <editor
              id="editor-subtitle"
              :inline=true
              v-model="subtitle"
              :init="tinyInitSubtitle"
              class="editor-content"
            />
          </div>
        </div>

        

        <div class="d-flex mb-6">
          <div class="ed-aside d-flex flex-column">
            <v-btn
              icon
              x-large
              title="Zdjęcie główne"
              :color="btnImageColor" 
              @click="showVideo = 1"
            >
              <v-icon>image</v-icon>
            </v-btn>
            <v-btn
              icon
              x-large
              title="Zdjęcie do slajdera"
              :color="btnPanoramaColor" 
              @click="showVideo = 2"
            >
              <v-icon>panorama</v-icon>
            </v-btn>
            <v-btn
              icon
              x-large
              title="Video"
              :color="btnVideoColor"
              @click="showVideo = 3"
            >
              <v-icon>slideshow</v-icon>
            </v-btn>
          </div>
          <div class="ed-content content-width flex-grow-1 relative">
            
            <v-card 
              v-show="showVideo == 1" 
              key="1"
              elevation="0"
              class="media-placeholder image-placeholder"
            >
              <v-responsive :aspect-ratio="1.5">
                <v-card-text class="pa-0">
                  <v-img
                    v-if="image_url"
                    aspect-ratio="1"
                    max-height="750"
                    max-width="750"
                    :src="config.serverUrl + '/thumbs/768x768/' + image_url"
                  ></v-img>
                </v-card-text>
                <div class="image-tools">
                  <image-uploader @uploaded="onImageUploaded" :serverUrl="config.serverUrl" />
                  <v-btn fab small color="gray" elevation="0" @click.stop="openMediaDialog('image-input')">
                    <v-icon>perm_media</v-icon>
                  </v-btn>
                  <v-btn
                    v-if="image_url"
                    fab
                    small
                    color="gray"
                    elevation="0"
                    @click="image_url = null"
                  >
                    <v-icon>clear</v-icon>
                  </v-btn>
                </div>
              </v-responsive>
            </v-card>

            <v-card 
              v-show="showVideo == 2" 
              key="2"
              elevation="0"
              class="media-placeholder image-placeholder"
            >
              <v-responsive :aspect-ratio="2">
                <v-card-text class="pa-0">
                  <v-img
                    v-if="image_2_url"
                    aspect-ratio="2"
                    max-height="375"
                    max-width="750"
                    :src="config.serverUrl + '/thumbs/768x768/' + image_2_url"
                  ></v-img>
                </v-card-text>
                <div class="image-tools">
                  <image-uploader @uploaded="onImage2Uploaded" :serverUrl="config.serverUrl" />
                  <v-btn fab small color="gray" elevation="0" @click.stop="openMediaDialog('image-2-input')">
                    <v-icon>perm_media</v-icon>
                  </v-btn>
                  <v-btn
                    v-if="image_2_url"
                    fab
                    small
                    color="gray"
                    elevation="0"
                    @click="image_2_url = null"
                  >
                    <v-icon>clear</v-icon>
                  </v-btn>
                </div>
                
              </v-responsive>
            </v-card>

            <v-card 
              v-show="showVideo == 3"
              key="3"
              elevation="0"
              class="main-video media-placeholder video-placeholder"
            >
              <v-responsive :aspect-ratio="16/9">
                <v-card-text v-html="video" class="pa-0"></v-card-text>
                
                <v-menu
                  v-model="insertVideoMenu"
                  :close-on-content-click="false"
                  :nudge-width="500"
                  offset-x
                >
                  <template v-slot:activator="{ on, attrs }">
                    <v-btn class="media-edit-btn" fab small color="gray" elevation="0" 
                      v-bind="attrs"
                      v-on="on"
                    >
                      <v-icon>code</v-icon>
                    </v-btn>
                  </template>
                  <v-card>
                    <v-toolbar
                      flat
                    >
                      <v-toolbar-title>Umieść film</v-toolbar-title>
                      <v-spacer></v-spacer>
                      <v-btn
                        icon
                        @click="insertVideoMenu = false"
                      >
                        <v-icon>close</v-icon>
                      </v-btn>
                    </v-toolbar>
                    <v-card-text class="py-0">
                      <v-textarea
                        name="video"
                        placeholder="Tutaj wstaw kod embed video (iframe)"
                        v-model="videoTmp"
                        hide-details
                        rows="6"
                        class="pt-0 mt-0"
                      ></v-textarea>
                    </v-card-text>
                    <v-card-actions>
                      <v-spacer></v-spacer>

                      <v-btn
                        text
                        large
                        @click="insertVideoMenu = false"
                      >
                        Anuluj
                      </v-btn>
                      <v-btn
                        color="primary"
                        text
                        large
                        @click="video = videoTmp; insertVideoMenu = false"
                      >
                        OK
                      </v-btn>
                    </v-card-actions>
                  </v-card>
                </v-menu>

                <v-btn
                  v-if="video"
                  class="media-clear-btn"
                  fab
                  small
                  color="gray"
                  elevation="0"
                  @click="video = videoTmp = null"
                >
                  <v-icon>clear</v-icon>
                </v-btn>
              </v-responsive>
            </v-card>


            <v-text-field 
              name="image_caption"
              label="Podpis obrazka" 
              type="text" 
              v-model="image_caption"
              class="mt-6"
            ></v-text-field>
            <input id="image-input" type="hidden" />
            <input name="image_url" type="hidden" v-model="image_url" />
            <input id="image-2-input" type="hidden" />
            <input name="image_2_url" type="hidden" v-model="image_2_url" />
            <input name="video" type="hidden" v-model="video" />
          </div>
        </div>

        <div class="d-flex">
          <div class="ed-aside">
          </div>
          <div id="editor-wrap" class="ed-content article-content article-cms editor-wrap flex-grow-1" style="width:750px;">
            <editor
              id="editor-content"
              :inline=true
              v-model="content"
              :init="tinyInit"
              class="editor-content"
            />
          </div>
        </div>

        
        <div class="d-flex mt-6">
          <div class="ed-aside relative">
          </div>
          <div class="ed-content flex-grow-1">
            <input type="hidden" name="id_author" v-model="id_author" />
          </div>
        </div>

        <div class="d-flex mb-10 mt-6">
          <div class="ed-aside relative">
          </div>
          <div class="ed-content flex-grow-1">
            <v-text-field
              name="author"
              v-model="author"
              label="Autor"
            ></v-text-field>
          </div>
        </div>

        <div class="d-flex mb-10 mt-6">
          <div class="ed-aside relative">
          </div>
          <div class="ed-content flex-grow-1">
            <v-btn
              depressed
              :color="has_tickets > 0 ? 'primary' : ''"
              @click="openTickets"
              class="w-100"
              x-large
            >
              <v-icon left>table_rows</v-icon>
              Wstaw tabelę z terminarzem ({{ parseInt(has_tickets) }})
            </v-btn>
          </div>
        </div>

        <div class="d-flex" style="margin-bottom: 250px;">
          <div class="ed-aside"></div>
          <div class="ed-content flex-grow-1">
            <gallery 
              v-model="gallery" 
              :article-id="id"
              :slug="slug"
              :serverUrl="config.serverUrl"
            />
          </div>
        </div>
      </div>


      <div class="pl-12 ed-drawer">
        <div class="sticked-top">
          <v-card 
            flat 
            tile
            width="360px"
            class="nobg-dark pt-6"
          >
            <v-toolbar
              elevation="0"
              color="transparent"
              class=""
            >
              <v-select
                name="state"
                :items="config.contentsStates"
                item-text="title"
                item-value="id"
                v-model="state"
                :background-color="state !== 1 ? 'red lighten-4' : ''"
                placeholder="Status"
                solox
                outlined
                rounded
                dense
                hide-details
              ></v-select>
              
              <v-btn
                rounded
                depressed
                color="primary"
                class="ml-2 medium"
                :loading="loading"
                @click="saveItem"
              >Zapisz</v-btn>

            </v-toolbar>
          
            <v-card-text class="py-4">
              <v-row>
                <v-col
                  cols="6"
                >
                  <label>Data aktualizacji</label>
                  <v-menu
                    ref="dateMenu"
                    v-model="dateMenu"
                    :close-on-content-click="false"
                    :return-value.sync="update_time_d"
                    transition="scale-transition"
                    offset-y
                    min-width="auto"
                  >
                    <template v-slot:activator="{ on, attrs }">
                      <v-text-field
                        v-model="update_time_d"
                        name="update_time_d"
                        readonly
                        rounded
                        outlined
                        hide-details
                        v-bind="attrs"
                        v-on="on"
                        dense
                      ></v-text-field>
                    </template>
                    <v-date-picker
                      v-model="update_time_d"
                      locale="pl"
                      :first-day-of-week="1"
                      no-title
                      scrollable
                      @input="dateMenu = false; $refs.dateMenu.save(update_time_d)"
                    >
                    </v-date-picker>
                  </v-menu>
                </v-col>
                <v-col cols="4">
                  <label>Godzina</label>
                  <v-text-field placeholder="Godzina" type="text" 
                    outlined 
                    rounded
                    dense
                    hide-details=""
                    v-model="update_time_h"
                    name="update_time_h"
                  ></v-text-field>
                </v-col>
                <v-col
                  cols="2"
                  class="d-flex align-end"
                >
                  <v-btn
                    icon
                    large
                    :color="(ord == 3) ? 'primary' : 'grey lighten-2'" 
                    @click=toggleOrd(3)
                    title="Przypnij zawsze na górze"
                  >
                    <v-icon>push_pin</v-icon>
                  </v-btn>
                  <input type="hidden" name="ord" v-model="ord" />
                </v-col>
              </v-row>

              <v-row>
                <v-col
                  cols="7"
                >
                  <label>Data archiwizacji</label>
                  <v-menu
                    ref="archivingDateMenu"
                    v-model="archivingDateMenu"
                    :close-on-content-click="false"
                    :return-value.sync="archiving_date"
                    transition="scale-transition"
                    offset-y
                    min-width="auto"
                  >
                    <template v-slot:activator="{ on, attrs }">
                      <v-text-field
                        v-model="archiving_date"
                        name="archiving_date"
                        readonly
                        outlined 
                        rounded
                        dense
                        hide-details
                        v-bind="attrs"
                        v-on="on"
                        clearable
                        clear-icon="cancel"
                      ></v-text-field>
                    </template>
                    <v-date-picker
                      v-model="archiving_date"
                      locale="pl"
                      :first-day-of-week="1"
                      no-title
                      scrollable
                      @input="archivingDateMenu = false; $refs.archivingDateMenu.save(archiving_date)"
                    >
                    </v-date-picker>
                  </v-menu>
                </v-col>
                <v-col
                  cols="5"
                  class="d-inline-flex align-end"
                >
                  <v-chip
                    v-if="isArchive"
                    class="ma-2"
                    color="red"
                    label
                    text-color="white"
                  >
                    <v-icon left>
                      report
                    </v-icon>
                    Archiwum
                  </v-chip>
                </v-col>
              </v-row>
              


              <!--<v-row>
                <v-col>
                  <label>Wyróżnij</label>
                  
                  <v-chip
                    filter
                    class="mr-2"
                    :color="(ord == 3) ? 'primary' : ''"
                    @click=toggleOrd(3)
                  >Przypięty</v-chip>
                  <v-chip
                    filter
                    :color="(ord == 2) ? 'accent' : ''"
                    @click=toggleOrd(2)
                  >Sponsorowany</v-chip>
                </v-col>
              </v-row>-->

              <v-row>
                <v-col>
                  <content-tags 
                    :inputData.sync="tags" 
                    :id_lang="id_lang"
                  />
                </v-col>
              </v-row>

              <v-row>
                <v-col>
                  <v-btn
                    rounded
                    depressed
                    :color="has_schedule ? 'primary' : ''"
                    @click="openRepertoire"
                  >
                    <v-icon left>event</v-icon>
                    {{(has_schedule) ? ('Terminarz (' + has_schedule + ')') : 'Dodaj do terminarza'}}
                  </v-btn>
                </v-col>
              </v-row>

              <v-row>
                <v-col>
                  <label>Język</label>
                  <v-select
                    name="id_lang"
                    :items="langs"
                    item-text="title"
                    item-value="id"
                    v-model="id_lang"
                    outlined
                    rounded
                    dense
                    hide-details
                    class="uppercase"
                  ></v-select>
                  <input type="hidden" name="view" v-model="view" />
                  <input type="hidden" name="id_category" v-model="id_category" />
                </v-col>
                <v-col>
                  <label>&nbsp;</label>
                  <v-btn
                    rounded
                    depressed
                    color="(id_translated) ? 'primary' : ''"
                    v-if="id > 0 && !id_source"
                    @click="addTranslation(2)"
                  >Przetłumacz EN</v-btn>
                  <v-btn
                    rounded
                    plain
                    color="secondary"
                    v-if="id > 0 && id_translated"
                    @click="showArticle(id_translated)"
                  >Pokaż EN</v-btn>
                  <v-btn
                    rounded
                    plain
                    color="secondary"
                    v-if="id > 0 && id_source"
                    @click="showArticle(id_source)"
                  >Pokaż PL</v-btn>
                </v-col>
              </v-row>

              <v-row>
                <v-col>
                  <div class="d-flex justify-space-between">
                    <label>Link do artykułu</label>
                    <div>
                      <v-btn
                        x-small
                        color="primary"
                        rounded
                        text
                        @click="copyLinkHandler"
                      >Kopiuj</v-btn>
                    </div>
                  </div>
                  <v-text-field 
                    append-icon="outbound"
                    @click:append="goToUrlHandler"
                    type="text" 
                    outlined 
                    rounded
                    dense
                    hide-details=""
                    v-model="articleLink"
                    readonly
                    class="article-link"
                  >
                  </v-text-field>
                </v-col>
              </v-row>

              <v-row>
                <v-col>
                  <log-dialog v-bind:id_record="id" v-bind:table_name="tableName"></log-dialog>
                </v-col>
              </v-row>

            </v-card-text>
          </v-card>
        </div>
      </div>
    </form>
    
    <v-dialog
      v-model="dialogMedia"
      max-width="94vw"
      transition="fade"
    >
      <v-card>
        <v-card-title class="headline">
          <span>Media</span>
          <v-spacer></v-spacer>
          <v-btn text icon @click="dialogMedia = false">
            <v-icon>close</v-icon>
          </v-btn>
        </v-card-title>
        <v-card-text v-html="dialogMediaContent" class="pa-0"></v-card-text>
      </v-card>
    </v-dialog>
    
    <select-repertoire v-bind:id="id" v-bind:dialog="editTickets" v-on:close-edit="editTickets = false" v-on:tickets-on="setHasTickets" />
    <article-repertoire v-bind:id="id" v-bind:dialog="editRepertoire" v-on:close-edit="editRepertoire = false" v-on:schedule-on="setHasSchedule" />
  </v-container>
</template>

<script>
import { mapGetters } from 'vuex'
import cms from '../api/cms'
import Editor from '@tinymce/tinymce-vue'
import slugify from '../api/slugify'
import ContentTags from '../components/ContentTags.vue'
import Gallery from '../components/ArticleGalleryx.vue';
import ImageUploader from '../components/ImageUploader.vue'
import LogDialog from '../components/LogDialog.vue'
import SelectRepertoire from '../components/SelectRepertoire.vue'
import ArticleRepertoire from '../components/ArticleRepertoire.vue'
import ArticleCategory from '../components/ArticleCategory.vue'

export default {
  name: 'Contents',
  props: ['id'],
  components: {
    'editor': Editor,
    ContentTags,
    Gallery,
    ImageUploader,
    LogDialog,
    SelectRepertoire,
    ArticleRepertoire,
    ArticleCategory
  },
  data: () => ({
    tableName: 'contents',
    id_category: null,
    slug: null,
    title: null,
    subtitle: null,
    clickbait: null,
    content: null,
    image_url: null,
    image_2_url: null,
    image_caption: null,
    video: null,
    author: '',
    state: null,
    ord: 0,
    update_time_d: null,
    update_time_h: null,
    id_author: null,
    id_lang: null,
    event_date: null,
    event_time: null,
    event_date_end: null,
    archiving_date: null,
    view: '',
    gallery: [],
    tags: [],
    has_tickets: null,
    has_schedule: null,

    // for new translated article
    id_source: 0,
    id_translated: 0,

    // slug
    showSlug: false,

    // main image
    showVideo: 1,
    dialogMedia: false,
    dialogMediaContent: '',

    imageInput: '',

    // main video
    videoTmp: null,
    insertVideoMenu: false,

    dateMenu: false,
    eventDateMenu: false,
    eventDateEndMenu: false,
    archivingDateMenu: false,
    loading: false,

    editTickets: false,
    editRepertoire: false,

    event_type: 0
  }),
  computed: {
    ...mapGetters('config', ['config', 'contentsStates']),
    btnImageColor() {
      return (this.showVideo == 1) ? 'primary' : 'grey lighten-2'
    },
    btnPanoramaColor() {
      return (this.showVideo == 2) ? 'primary' : 'grey lighten-2'
    },
    btnVideoColor() {
      return (this.showVideo == 3) ? 'primary' : 'grey lighten-2'
    },
    tinyInit() {
      return {
        width: 750,
        language: 'pl',
        skin: (localStorage.getItem("dark") == 'true') ? 'oxide-dark' : 'oxide',
        placeholder: 'Treść artykułu...',
        menubar: false,
        object_resizing: false,
        entity_encoding : 'raw',
        browser_spellcheck: true,
        media_filter_html: false,
        media_live_embeds: true,
        extended_valid_elements: 'script[language|type|src|class],iframe[type|width|height|src|allow|allowfullscreen|style|frameborder|id|scrolling],sr-basic-widget[*]',
        relative_urls : false,
        remove_script_host : true,
        document_base_url : "/",
        convert_urls : true,
        plugins: [
          'advlist autolink lists link image charmap preview anchor',
          'searchreplace visualblocks code fullscreen',
          'media table textcolor paste code responsivefilemanager '
        ],
        toolbar: [
          'undo redo | styleselect | fontsizeselect | bold italic blockquote | alignleft aligncenter alignright alignjustify | forecolor backcolor',
          'bullist numlist | outdent indent | table | link anchor image media | responsivefilemanager | removeformat code' ],
        image_advtab: true,
        external_filemanager_path: this.config.serverUrl + '/filemanager/',
        filemanager_title: 'Media',
        external_plugins: {
          'responsivefilemanager': this.config.serverUrl + '/js/tinymce/plugins/responsivefilemanager/plugin.min.js',
          'filemanager': this.config.serverUrl + '/filemanager/plugin.min.js'
        },
        setup: (editor) => {
          editor.on("focus", () => {
            document.getElementById("editor-wrap").classList.add("focused");
          });
          editor.on("blur", () => {
            document.getElementById("editor-wrap").classList.remove("focused");
          });
          editor.ui.registry.addContextToolbar("editimage", {
            predicate: (node) => {
              return node.nodeName.toLowerCase() === "img";
            },
            items: "editimage removeimage",
            position: "node",
            scope: "node"
          });
          editor.ui.registry.addButton("editimage", {
            icon: "edit-block",
            onAction: () => {
              editor.execCommand("mceImage");
            }
          });
          editor.ui.registry.addButton("removeimage", {
            icon: "remove",
            onAction: () => {
              const node = tinymce.activeEditor.selection.getNode();
              node.remove();
            }
          });
        }
      }
    },
    tinyInitSubtitle() {
      return {
        width: 750,
        language: 'pl',
        skin: (localStorage.getItem("dark") == 'true') ? 'oxide-dark' : 'oxide',
        placeholder: 'Wprowadzenie',
        menubar: false,
        object_resizing: false,
        entity_encoding : 'raw',
        browser_spellcheck: true,
        media_filter_html: false,
        media_live_embeds: false,
        relative_urls : false,
        remove_script_host : true,
        document_base_url : "/",
        convert_urls : true,
        plugins: [
          'advlist autolink lists link charmap preview anchor',
          'searchreplace visualblocks code',
          'media table textcolor paste code'
        ],
        toolbar: [
          'bold italic | alignleft aligncenter alignright alignjustify | forecolor | bullist numlist | link anchor | removeformat code' ],
        image_advtab: false,
      }
    },
    /*view() {
      return (this.id_category) ? this.categoryTemplate(this.id_category).view : this.categoryTemplate(1).view
    },*/
    langs() {
      return this.config.langs
    },
    isArchive() {
      if (this.archiving_date) {
        const today = new Date().toISOString().split('T')[0];
        if (this.archiving_date <= today) {
          return true
        }
      }

      return false
    },
    articleLink() {
      if (!this.id) { return ''; }
      const lang = this.langs.find(item => item.id === this.id_lang);
      return lang ? window.location.origin + '/' + lang.title + '/' + this.slug + '/' + this.id : ''
    }
  },
  watch: {
    video () {
      this.$nextTick(() => {
        this.resizeVideos();
      });
    },
    /*imageInput () {
      this.dialogMedia = false;
    }*/
  },
  mounted() {
    this.loadItem();
    //this.dark = localStorage.getItem("dark");
  },  
  methods: {
    loadItem() {
      const urlParams = new URLSearchParams(window.location.search);
      const id_source = urlParams.get('id_source');
      const translate_to = urlParams.get('translate_to');
      
      if (this.id > 0 || id_source > 0) {
        this.loading = true;
        let params = {};

        if (id_source && id_source > 0) {
          params.id_source = id_source;
        }
        if (translate_to && translate_to != 1) {
          params.translate_to = translate_to;
        }

        cms.getItem(this.tableName, this.id, params)
        .then(response => {
          if (response) {
            this.slug = response.slug;
            this.id_category = response.id_category;
            this.title = response.title;
            this.subtitle = response.subtitle;
            this.clickbait = response.clickbait;
            this.content = response.content;
            this.image_url = response.image_url;
            this.image_2_url = response.image_2_url;
            this.image_alt = response.image_alt;
            this.image_caption = response.image_caption;
            this.video = response.video;
            this.videoTmp = response.video;
            this.author = response.author;
            this.state = response.state;
            this.ord = response.ord;
            this.update_time_d = (response.update_time && response.update_time != '0000-00-00 00:00:00') ? response.update_time.substr(0, 10) : new Date().toISOString().substr(0, 10);
            this.update_time_h = (response.update_time && response.update_time != '0000-00-00 00:00:00') ? response.update_time.substr(11, 5) : new Date().toISOString().substr(11, 5);
            this.id_author = response.id_author;
            this.id_lang = (response.id_lang) ? response.id_lang : 1;
            this.event_date = response.event_date;
            this.event_time = response.event_time;
            this.event_date_end = response.event_date_end;
            this.archiving_date = response.archiving_date;
            this.view = response.view;
            this.id_source = response.id_source;
            this.id_translated = response.id_translated;
            //tags
            this.tags = response.tags;
            
            //gallery
            this.gallery = [...response.gallery];

            this.has_tickets = response.has_tickets;
            this.has_schedule = response.has_schedule;

          } else {
            this.$refs.form.reset();
          }

          //resize videos
          this.$nextTick(() => {
            this.resizeVideos();
          });
          
          this.loading = false;
        });
      } else {
        //update time
        let d = new Date();
        this.update_time_d = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().substr(0, 10);
        this.update_time_h = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().substr(11, 5);

        //id lang
        /*const urlParams = new URLSearchParams(window.location.search);
        const id_lang = urlParams.get('id_lang');

        if (id_lang && id_lang != 1) {

        }*/
        
        /*const id_cat = urlParams.get('id_category');
        if (id_cat) {
          this.id_category = parseInt(id_cat);
        }*/

        //state
        this.state = 1;
        // lang
        this.id_lang = 1;
      }
    },
    saveItem() {
      this.loading = true;

      var elems = document.getElementById("form-contents").elements;
      var fd = {};

      for (let i = 0; i < elems.length; i++) {
        if (elems[i].name) {
          fd[elems[i].name] = elems[i].value;
        }
      }

      fd.content = this.content;
      fd.subtitle = this.subtitle;
      fd.tags = this.tags; //fd.tags = this.tags.map((item) => item.id )
      fd.gallery = this.gallery;
      
      if (this.id > 0) {
        cms.update(this.tableName, this.id, fd)
        .then(response => {
          if (response.id) {
            this.$store.commit('snack/open', {text: 'Artykuł pomyślnie zapisany', color: 'success'});
          } else {
            this.$store.commit('snack/open', {text: (response.message) ? response.message : 'Nie udało się zapisać zmian', color: 'error'});
          }
          this.loading = false;
          this.loadItem();
          this.parentRefresh();
        });
      } else {
        cms.create(this.tableName, fd)
        .then(response => {
          if (response.id) {
            this.id = response.id;
            this.$store.commit('snack/open', {text: 'Artykuł pomyślnie zapisany', color: 'success'});
            this.$router.push({ path: '/contents/' + response.id });
          } else {
            this.$store.commit('snack/open', {text: (response.message) ? response.message : 'Nie udało się zapisać zmian', color: 'error'});
          }
          this.loading = false;
          this.loadItem();
          this.parentRefresh();
        });
      }
    },
    toggleOrd(clickedOrd) {
      this.ord = (clickedOrd == this.ord) ? 0 : clickedOrd
    },
    resizeVideos() {
      const articleWidth = document.querySelector('.content-width').offsetWidth;
      const videos = document.querySelectorAll("iframe[src*='youtube'], iframe[src*='vimeo']");

      [].map.call(videos, function(item) {
        item.removeAttribute('width');
        item.removeAttribute('height');
        item.style.width = articleWidth + 'px';
        item.style.height = articleWidth * parseFloat(9/16) + 'px';
      });
    },
    openMediaDialog(field_id) {
      console.log(field_id)
      //if (this.dialogMediaContent == '') {
        this.dialogMediaContent = '<iframe width="100%" style="height:80vh;" frameborder="0" src="' + this.config.serverUrl + '/filemanager/dialog.php?relative_url=1&type=0&field_id=' + field_id + '" data-alloy-tabstop="true" tabindex="-1"></iframe>';
      //}

      //window.addEventListener('message', onMessage);
      this.dialogMedia = true;
    },
    onImageUploaded(url) {
      this.image_url = url;
    },
    onImage2Uploaded(url) {
      this.image_2_url = url;
    },
    abort() {
      window.close();
    },
    titleToSlug(force) {
      if (!this.slug || force) {
        this.slug = slugify(this.title)
      }
    },
    titleToClickbait(force) {
      if (!this.clickbait || force) {
        this.clickbait = this.title
      }
    },
    /*copySlug() {
      let copyInput = document.getElementById('slug');
      copyInput.select();
      copyInput.setSelectionRange(0, 99999);
      document.execCommand("copy");
      this.$store.commit('snack/open', {text: 'Slug skopiowany do schowka'});
    },*/
    parentRefresh() {
      window.opener.formRefresh();
    },
    updateArchivingDateEnd(event_date) {
      const date = new Date(event_date);
      date.setDate(date.getDate() + 14);
      this.archiving_date = date.toISOString().split('T')[0];
    },
    updateArchivingDate(event_date) {
      if (!this.event_date_end) {
        this.updateArchivingDateEnd(event_date);
      }
    },
    copyLinkHandler() {
      navigator.clipboard.writeText(this.articleLink).then(() => {
        this.$store.commit('snack/open', {text: 'Link skopiowany!', color: 'success'});
      }).catch(err => {
        console.error('Failed to copy: ', err);
      });
    },
    goToUrlHandler() {
      window.open(this.articleLink, "_blank");
    },
    addTranslation(id_lang_to_add) {

      let editRoute = this.$router.resolve({ 
        name: 'Artykuł',
        params: { id: (this.id_translated) ? this.id_translated : 0 },
      });

      let url = editRoute.href + '?id_source=' + this.id + '&translate_to=' + id_lang_to_add;
      
      window.open(url, '_blank');
    },
    showArticle(id) {
      let editRoute = this.$router.resolve({ 
        name: 'Artykuł',
        params: { id: id },
      });

      let url = editRoute.href;
      
      window.open(url, '_blank');
    },
    openTickets() {
      if (this.id == 0) {
        this.$store.commit('snack/open', {text: 'Zapisz artykuł przed wstawieniem biletów.', color: 'error'});
      } else {
        this.editTickets = true
      }
    },
    openRepertoire() {
      if (this.id == 0) {
        this.$store.commit('snack/open', {text: 'Zapisz artykuł przed wstawieniem repertuaru.', color: 'error'});
      } else {
        this.editRepertoire = true
      }
    },
    setHasTickets(val) {
      this.has_tickets = (val) ? val : 0;
    },
    setHasSchedule(val) {
      this.has_schedule = (val) ? val : 0;
    },
    updateCategoryHandler(val) {
      console.log(val)
      this.id_category = (val) ? val : 0;
    }
  }
}
</script>

<style>
  .relative {
    position: relative;
  }
  .gap-2 {
    gap: 8px;
  }
  .items-center {
    align-items: center;
  }
  .ed {
    width: 90%;
  }
  .ed-aside {
    width: 100px;
  }
  .main-video iframe {
    display: block;
  }
  .image-tools {
    position: absolute;
    top: 0.5rem;
    left: 0.5rem;
    display: flex;
    gap: 8px;
  }
  .media-edit-btn {
    position: absolute;
    top: 0.5rem;
    left: 0.5rem;
  }
  .media-clear-btn {
    position: absolute;
    top: 0.5rem;
    left: 3.5rem;
  }
  .v-textarea.slim textarea {
    margin-top: 0 !important;
  }
  .inp-with-btn .v-input__append-inner {
    margin-top: 2px !important;
  }
  .v-text-field--rounded.inp-with-btn > .v-input__control > .v-input__slot {
    padding-right: 2px;
  }
  .mce-content-body:not([dir=rtl])[data-mce-placeholder]:not(.mce-visualblocks)::before {
    cursor: text;
  }
  .subtitle-content .mce-content-body:not([dir=rtl])[data-mce-placeholder]:not(.mce-visualblocks)::before {
    top: 0;
  }
  .subtitle-label {
    color: rgba(0, 0, 0, 0.6);
    height: 20px;
    line-height: 20px;
    letter-spacing: normal;
    font-size: 12px;
  }
  .uppercase {
    text-transform: uppercase;
  }
  .lbl {
    display: block;
    padding-left: 8px;
    padding-bottom: 4px;
    font-weight: 700;
    font-size: 14px;
    color: rgba(0, 0, 0, 0.6);
  }
  
  @media (min-width: 1264px) {
    .ed {
      width: 850px;
    }
    .f3-l {
      font-size: 1.5rem;
    }
    .f5-l {
      font-size: 1.125rem;
    }
    .fw7 {
      font-weight: 700;
    }
    /*.ed .v-text-field input, 
    .ed .v-text-field textarea {
      font-size: 1.25rem;
    }
    .ed .v-text-field.textarea-title textarea {
      font-weight: 700;
      font-size: 24px;
    }*/
  }
</style>
<!--https://stackoverflow.com/questions/55808628/how-to-clear-v-autocomplete-multiple-search-input-after-selecting-the-checkbox-->