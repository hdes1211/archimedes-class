export type StudentGalleryPhoto = string | {
  src: string
  alt: string
}

export type StudentGallery =
  | []
  | [StudentGalleryPhoto]
  | [StudentGalleryPhoto, StudentGalleryPhoto]
  | [StudentGalleryPhoto, StudentGalleryPhoto, StudentGalleryPhoto]
  | [StudentGalleryPhoto, StudentGalleryPhoto, StudentGalleryPhoto, StudentGalleryPhoto]

export type StudentSocials = {
  instagram?: string
  tiktok?: string
  discord?: string
  whatsapp?: string
}

export type Student = {
  id: string
  fullName: string
  nickname?: string
  portrait?: string
  gallery?: StudentGallery
  bio?: string
  interests?: string[]
  funFact?: string
  quote?: string
  spotifyUrl?: string
  socials?: StudentSocials
}

// Add entries only after each student (and, where required, their guardian) has approved publication.
export const students: Student[] = [
  {
    id: "student-001",
    fullName: "Achmad Wildan Nabil",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-001/portrait.webp",

    gallery: [
      "/images/students/student-001/gallery-01.webp",
      "/images/students/student-001/gallery-02.webp",
      "/images/students/student-001/gallery-03.webp",
      "/images/students/student-001/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-002",
    fullName: "Adhi Pranata Wicaksono",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-002/portrait.webp",

    gallery: [
      "/images/students/student-002/gallery-01.webp",
      "/images/students/student-002/gallery-02.webp",
      "/images/students/student-002/gallery-03.webp",
      "/images/students/student-002/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-003",
    fullName: "Ahmad Syarifudin Al-Hafiz",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-003/portrait.webp",

    gallery: [
      "/images/students/student-003/gallery-01.webp",
      "/images/students/student-003/gallery-02.webp",
      "/images/students/student-003/gallery-03.webp",
      "/images/students/student-003/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-004",
    fullName: "Albarcha Shakti Samudra",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-004/portrait.webp",

    gallery: [
      "/images/students/student-004/gallery-01.webp",
      "/images/students/student-004/gallery-02.webp",
      "/images/students/student-004/gallery-03.webp",
      "/images/students/student-004/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-005",
    fullName: "Alfalfa Aryanda Purta",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-005/portrait.webp",

    gallery: [
      "/images/students/student-005/gallery-01.webp",
      "/images/students/student-005/gallery-02.webp",
      "/images/students/student-005/gallery-03.webp",
      "/images/students/student-005/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Motivation without action it's just masturbation.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/alfalfaputra_/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-006",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-006/portrait.webp",

    gallery: [
      "/images/students/student-006/gallery-01.webp",
      "/images/students/student-006/gallery-02.webp",
      "/images/students/student-006/gallery-03.webp",
      "/images/students/student-006/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-007",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-007/portrait.webp",

    gallery: [
      "/images/students/student-007/gallery-01.webp",
      "/images/students/student-007/gallery-02.webp",
      "/images/students/student-007/gallery-03.webp",
      "/images/students/student-007/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-008",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-008/portrait.webp",

    gallery: [
      "/images/students/student-008/gallery-01.webp",
      "/images/students/student-008/gallery-02.webp",
      "/images/students/student-008/gallery-03.webp",
      "/images/students/student-008/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-009",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-009/portrait.webp",

    gallery: [
      "/images/students/student-009/gallery-01.webp",
      "/images/students/student-009/gallery-02.webp",
      "/images/students/student-009/gallery-03.webp",
      "/images/students/student-009/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-010",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-010/portrait.webp",

    gallery: [
      "/images/students/student-010/gallery-01.webp",
      "/images/students/student-010/gallery-02.webp",
      "/images/students/student-010/gallery-03.webp",
      "/images/students/student-010/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-011",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-011/portrait.webp",

    gallery: [
      "/images/students/student-011/gallery-01.webp",
      "/images/students/student-011/gallery-02.webp",
      "/images/students/student-011/gallery-03.webp",
      "/images/students/student-011/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-012",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-012/portrait.webp",

    gallery: [
      "/images/students/student-012/gallery-01.webp",
      "/images/students/student-012/gallery-02.webp",
      "/images/students/student-012/gallery-03.webp",
      "/images/students/student-012/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-013",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-013/portrait.webp",

    gallery: [
      "/images/students/student-013/gallery-01.webp",
      "/images/students/student-013/gallery-02.webp",
      "/images/students/student-013/gallery-03.webp",
      "/images/students/student-013/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-014",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-014/portrait.webp",

    gallery: [
      "/images/students/student-014/gallery-01.webp",
      "/images/students/student-014/gallery-02.webp",
      "/images/students/student-014/gallery-03.webp",
      "/images/students/student-014/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-015",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-015/portrait.webp",

    gallery: [
      "/images/students/student-015/gallery-01.webp",
      "/images/students/student-015/gallery-02.webp",
      "/images/students/student-015/gallery-03.webp",
      "/images/students/student-015/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
  {
    id: "student-016",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-016/portrait.webp",

    gallery: [
      "/images/students/student-016/gallery-01.webp",
      "/images/students/student-016/gallery-02.webp",
      "/images/students/student-016/gallery-03.webp",
      "/images/students/student-016/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-017",
    fullName: "Galih Satrio Nugroho",
    nickname: "El Hengker",

    portrait: "/images/students/student-017/portrait.webp",

    gallery: [
      "/images/students/student-017/gallery-01.webp",
      "/images/students/student-017/gallery-02.webp",
      "/images/students/student-017/gallery-03.webp",
      "/images/students/student-017/gallery-04.webp",
    ],

    bio: "Apa coba?",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "High Cortisol.",

    quote: "Bersama kita together.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/lil.ry01tok/",
      tiktok: "https://www.tiktok.com/@mayeon.29",
      discord: "@ximon.cvbnm",
      whatsapp: "https://wa.me/089541195530",
    },
  },
    {
    id: "student-018",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-018/portrait.webp",

    gallery: [
      "/images/students/student-018/gallery-01.webp",
      "/images/students/student-018/gallery-02.webp",
      "/images/students/student-018/gallery-03.webp",
      "/images/students/student-018/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-019",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-019/portrait.webp",

    gallery: [
      "/images/students/student-019/gallery-01.webp",
      "/images/students/student-019/gallery-02.webp",
      "/images/students/student-019/gallery-03.webp",
      "/images/students/student-019/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-020",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-020/portrait.webp",

    gallery: [
      "/images/students/student-020/gallery-01.webp",
      "/images/students/student-020/gallery-02.webp",
      "/images/students/student-020/gallery-03.webp",
      "/images/students/student-020/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
  {
    id: "student-021",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-021/portrait.webp",

    gallery: [
      "/images/students/student-021/gallery-01.webp",
      "/images/students/student-021/gallery-02.webp",
      "/images/students/student-021/gallery-03.webp",
      "/images/students/student-021/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-022",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-022/portrait.webp",

    gallery: [
      "/images/students/student-022/gallery-01.webp",
      "/images/students/student-022/gallery-02.webp",
      "/images/students/student-022/gallery-03.webp",
      "/images/students/student-022/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-023",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-023/portrait.webp",

    gallery: [
      "/images/students/student-023/gallery-01.webp",
      "/images/students/student-023/gallery-02.webp",
      "/images/students/student-023/gallery-03.webp",
      "/images/students/student-023/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-024",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-024/portrait.webp",

    gallery: [
      "/images/students/student-024/gallery-01.webp",
      "/images/students/student-024/gallery-02.webp",
      "/images/students/student-024/gallery-03.webp",
      "/images/students/student-024/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-025",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-025/portrait.webp",

    gallery: [
      "/images/students/student-025/gallery-01.webp",
      "/images/students/student-025/gallery-02.webp",
      "/images/students/student-025/gallery-03.webp",
      "/images/students/student-025/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
  {
    id: "student-026",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-026/portrait.webp",

    gallery: [
      "/images/students/student-026/gallery-01.webp",
      "/images/students/student-026/gallery-02.webp",
      "/images/students/student-026/gallery-03.webp",
      "/images/students/student-026/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-027",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-027/portrait.webp",

    gallery: [
      "/images/students/student-027/gallery-01.webp",
      "/images/students/student-027/gallery-02.webp",
      "/images/students/student-027/gallery-03.webp",
      "/images/students/student-027/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-028",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-028/portrait.webp",

    gallery: [
      "/images/students/student-028/gallery-01.webp",
      "/images/students/student-028/gallery-02.webp",
      "/images/students/student-028/gallery-03.webp",
      "/images/students/student-028/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-029",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-029/portrait.webp",

    gallery: [
      "/images/students/student-029/gallery-01.webp",
      "/images/students/student-029/gallery-02.webp",
      "/images/students/student-029/gallery-03.webp",
      "/images/students/student-029/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-030",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-030/portrait.webp",

    gallery: [
      "/images/students/student-030/gallery-01.webp",
      "/images/students/student-030/gallery-02.webp",
      "/images/students/student-030/gallery-03.webp",
      "/images/students/student-030/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
  {
    id: "student-031",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-031/portrait.webp",

    gallery: [
      "/images/students/student-031/gallery-01.webp",
      "/images/students/student-031/gallery-02.webp",
      "/images/students/student-031/gallery-03.webp",
      "/images/students/student-031/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-032",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-032/portrait.webp",

    gallery: [
      "/images/students/student-032/gallery-01.webp",
      "/images/students/student-032/gallery-02.webp",
      "/images/students/student-032/gallery-03.webp",
      "/images/students/student-032/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-033",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-033/portrait.webp",

    gallery: [
      "/images/students/student-033/gallery-01.webp",
      "/images/students/student-033/gallery-02.webp",
      "/images/students/student-033/gallery-03.webp",
      "/images/students/student-033/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-034",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-034/portrait.webp",

    gallery: [
      "/images/students/student-034/gallery-01.webp",
      "/images/students/student-034/gallery-02.webp",
      "/images/students/student-034/gallery-03.webp",
      "/images/students/student-034/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },
    {
    id: "student-035",
    fullName: "Nama Lengkap Siswa",
    nickname: "Nama Panggilan",

    portrait: "/images/students/student-035/portrait.webp",

    gallery: [
      "/images/students/student-035/gallery-01.webp",
      "/images/students/student-035/gallery-02.webp",
      "/images/students/student-035/gallery-03.webp",
      "/images/students/student-035/gallery-04.webp",
    ],

    bio: "Tuliskan bio siswa di sini. Kamu dapat menulis lebih dari satu kalimat dan menggunakan beberapa paragraf.",

    interests: [
      "Reading",
      "Writing",
      "Gaming",
    ],

    funFact: "Tuliskan fakta menarik tentang siswa di sini.",

    quote: "Tuliskan kutipan atau kalimat favorit siswa di sini.",

    spotifyUrl: "https://open.spotify.com/playlist/CONTOH",

    socials: {
      instagram: "https://www.instagram.com/username/",
      tiktok: "https://www.tiktok.com/@username",
      discord: "username",
      whatsapp: "https://wa.me/6281234567890",
    },
  },]
