
// src/services/music.service.js

// ===================================
// 1. MEMBERS STATIC DATA
// ===================================

const members = [
  {
    name: 'RM',
    role: 'Leader / Rapper',
    image: 'assets/images/members/rm.jpg'
  },
  {
    name: 'Jin',
    role: 'Vocalist',
    image: 'assets/images/members/jin.jpg'
  },
  {
    name: 'SUGA',
    role: 'Rapper',
    image: 'assets/images/members/suga.jpg'
  },
  {
    name: 'j-hope',
    role: 'Rapper / Dancer',
    image: 'assets/images/members/jhope.jpg'
  },
  {
    name: 'Jimin',
    role: 'Vocalist / Dancer',
    image: 'assets/images/members/jimin.jpg'
  },
  {
    name: 'V',
    role: 'Vocalist',
    image: 'assets/images/members/v.jpg'
  },
  {
    name: 'Jungkook',
    role: 'Vocalist',
    image: 'assets/images/members/jk.jpg'
  }
];

// ===================================
// 2. ALBUMS STATIC DATA
// ===================================

const albums = [
  {
    id: 1,
    name: 'Dark & Wild',
    year: 2014,
    cover: 'assets/images/albums/dark-wild.jpg',
    songs: [
      { id: 1, title: 'Intro: What Am I to You', duration: '2:03', audioUrl: 'assets/audio/what-am-i-to-you.mp3' },
      { id: 2, title: 'Danger', duration: '4:06', audioUrl: 'assets/audio/danger.mp3' },
      { id: 3, title: 'War of Hormone', duration: '4:26', audioUrl: 'assets/audio/war-of-hormone.mp3' },
      { id: 4, title: 'Let Me Know', duration: '4:15', audioUrl: 'assets/audio/let-me-know.mp3' },
      { id: 5, title: 'Rain', duration: '4:25', audioUrl: 'assets/audio/rain.mp3' },
      { id: 6, title: 'BTS Cypher Pt.3: Killer', duration: '4:28', audioUrl: 'assets/audio/cypher-3.mp3' }
    ]
  },

  {
    id: 2,
    name: 'The Most Beautiful Moment in Life: Young Forever',
    year: 2016,
    cover: 'assets/images/albums/young-forever.jpg',
    songs: [
      { id: 7, title: 'I NEED U', duration: '3:31', audioUrl: 'assets/audio/i-need-u.mp3' },
      { id: 8, title: 'RUN', duration: '3:57', audioUrl: 'assets/audio/run.mp3' },
      { id: 9, title: 'Butterfly', duration: '4:00', audioUrl: 'assets/audio/butterfly.mp3' },
      { id: 10, title: 'Save ME', duration: '3:16', audioUrl: 'assets/audio/save-me.mp3' },
      { id: 11, title: 'Fire', duration: '3:23', audioUrl: 'assets/audio/fire.mp3' },
      { id: 12, title: 'Young Forever', duration: '2:51', audioUrl: 'assets/audio/young-forever.mp3' }
    ]
  },

  {
    id: 3,
    name: 'Wings',
    year: 2016,
    cover: 'assets/images/albums/wings.jpg',
    songs: [
      { id: 13, title: 'Intro: Boy Meets Evil', duration: '2:02', audioUrl: 'assets/audio/boy-meets-evil.mp3' },
      { id: 14, title: 'Blood Sweat & Tears', duration: '3:37', audioUrl: 'assets/audio/blood-sweat-tears.mp3' },
      { id: 15, title: 'Begin', duration: '3:37', audioUrl: 'assets/audio/begin.mp3' },
      { id: 16, title: 'Lie', duration: '3:37', audioUrl: 'assets/audio/lie.mp3' },
      { id: 17, title: 'Stigma', duration: '3:39', audioUrl: 'assets/audio/stigma.mp3' },
      { id: 18, title: 'Awake', duration: '3:46', audioUrl: 'assets/audio/awake.mp3' },
      { id: 19, title: 'Lost', duration: '4:01', audioUrl: 'assets/audio/lost.mp3' }
    ]
  },

  {
    id: 4,
    name: 'Love Yourself: Answer',
    year: 2018,
    cover: 'assets/images/albums/love-yourself-answer.jpg',
    songs: [
      { id: 20, title: 'Euphoria', duration: '3:49', audioUrl: 'assets/audio/euphoria.mp3' },
      { id: 21, title: 'Trivia: Just Dance', duration: '3:45', audioUrl: 'assets/audio/just-dance.mp3' },
      { id: 22, title: 'Serendipity', duration: '4:37', audioUrl: 'assets/audio/serendipity.mp3' },
      { id: 23, title: 'DNA', duration: '3:43', audioUrl: 'assets/audio/dna.mp3' },
      { id: 24, title: 'Fake Love', duration: '4:02', audioUrl: 'assets/audio/fake-love.mp3' },
      { id: 25, title: 'IDOL', duration: '3:42', audioUrl: 'assets/audio/idol.mp3' },
      { id: 26, title: 'Answer: Love Myself', duration: '4:11', audioUrl: 'assets/audio/love-myself.mp3' }
    ]
  },

  {
    id: 5,
    name: 'Map of the Soul: 7',
    year: 2020,
    cover: 'assets/images/albums/map-of-the-soul-7.jpg',
    songs: [
      { id: 27, title: 'Intro: Persona', duration: '2:51', audioUrl: 'assets/audio/persona.mp3' },
      { id: 28, title: 'Black Swan', duration: '3:18', audioUrl: 'assets/audio/black-swan.mp3' },
      { id: 29, title: 'ON', duration: '4:06', audioUrl: 'assets/audio/on.mp3' },
      { id: 30, title: 'Filter', duration: '3:00', audioUrl: 'assets/audio/filter.mp3' },
      { id: 31, title: 'My Time', duration: '3:54', audioUrl: 'assets/audio/my-time.mp3' },
      { id: 32, title: 'Louder than Bombs', duration: '3:37', audioUrl: 'assets/audio/louder-than-bombs.mp3' },
      { id: 33, title: 'We Are Bulletproof: The Eternal', duration: '4:21', audioUrl: 'assets/audio/bulletproof-eternal.mp3' }
    ]
  },

  {
    id: 6,
    name: 'BE',
    year: 2020,
    cover: 'assets/images/albums/be.jpg',
    songs: [
      { id: 34, title: 'Life Goes On', duration: '3:27', audioUrl: 'assets/audio/life-goes-on.mp3' },
      { id: 35, title: 'Fly To My Room', duration: '3:42', audioUrl: 'assets/audio/fly-to-my-room.mp3' },
      { id: 36, title: 'Blue & Grey', duration: '4:14', audioUrl: 'assets/audio/blue-and-grey.mp3' },
      { id: 37, title: 'Telepathy', duration: '3:22', audioUrl: 'assets/audio/telepathy.mp3' },
      { id: 38, title: 'Dis-ease', duration: '3:59', audioUrl: 'assets/audio/dis-ease.mp3' },
      { id: 39, title: 'Stay', duration: '3:24', audioUrl: 'assets/audio/stay.mp3' },
      { id: 40, title: 'Dynamite', duration: '3:19', audioUrl: 'assets/audio/dynamite.mp3' }
    ]
  },

  {
    id: 7,
    name: 'Proof',
    year: 2022,
    cover: 'assets/images/albums/proof.jpg',
    songs: [
      { id: 41, title: 'Born Singer', duration: '3:52', audioUrl: 'assets/audio/born-singer.mp3' },
      { id: 42, title: 'No More Dream', duration: '3:42', audioUrl: 'assets/audio/no-more-dream.mp3' },
      { id: 43, title: 'Spring Day', duration: '4:34', audioUrl: 'assets/audio/spring-day.mp3' },
      { id: 44, title: 'Yet To Come', duration: '3:13', audioUrl: 'assets/audio/yet-to-come.mp3' },
      { id: 45, title: 'Run BTS', duration: '3:24', audioUrl: 'assets/audio/run-bts.mp3' },
      { id: 46, title: 'For Youth', duration: '4:22', audioUrl: 'assets/audio/for-youth.mp3' }
    ]
  }
];

// ===================================
// 3. API SERVICE METHODS
// ===================================

const getAllMembers = () => members;

const getAllAlbums = () => albums;

const getAlbumById = (id) =>
  albums.find(album => album.id === Number(id));

const getAllSongs = () =>
  albums.flatMap(album =>
    album.songs.map(song => ({
      ...song,
      albumId: album.id,
      albumName: album.name
    }))
  );

module.exports = {
  getAllMembers,
  getAllAlbums,
  getAlbumById,
  getAllSongs
};
