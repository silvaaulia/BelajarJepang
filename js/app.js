const chapters = [
  ["Kata Benda dan は", ["です", "～は～です"], "Memperkenalkan diri dan menyatakan identitas."],
  ["Ini, Itu, dan Yang Itu", ["これ・それ・あれ", "この・その・あの"], "Menunjuk benda dan membedakan jarak."],
  ["Tempat dan ここ・そこ", ["ここ・そこ・あそこ", "どこ"], "Menanyakan dan menyatakan letak."],
  ["Waktu", ["～時", "～から～まで"], "Menyatakan waktu, awal, dan akhir."],
  ["Pergi, Datang, Pulang", ["行きます", "～に行きます"], "Berkegiatan dengan kata kerja dasar."],
  ["Objek dengan を", ["～を～ます", "～をします"], "Menyatakan objek dan tindakan."],
  ["Alat dan Cara", ["で", "～で～ます"], "Menanyakan alat, cara, dan sarana."],
  ["Pola なります", ["～は～が"], "Menyatakan kepemilikan dan keadaan."],
  ["Partikel が", ["～が～ます", "～が好きです"], "Memperkenalkan subjek yang diketahui."],
  ["Ada と Tidak Ada", ["あります", "います"], "Membedakan benda mati dan makhluk hidup."],
  ["Jumlah", ["～に～が～あります", "～つ"], "Menyatakan jumlah dan jumlah benda."],
  ["Perbandingan", ["～より", "～がいちばん"], "Membandingkan dua hal atau lebih."],
  ["Keinginan", ["～たいです", "～がほしいです"], "Mengungkapkan keinginan."],
  ["Kata Kerja Bentuk て", ["～てください", "～てもいいです"], "Memberi permintaan dan izin."],
  ["Rencana Sedang", ["～ています", "～ていません"], "Menyatakan aktivitas berlangsung atau hasil keadaan."],
  ["Kata Sifat", ["～いです", "～なです"], "Memasukkan kata sifat ke kalimat."],
  ["Ingin Melakukan", ["～に行きます", "～たいです"], "Menggabungkan tujuan dengan keinginan."],
  ["Bentuk Kamus dan 能", ["辞書形", "ことができます"], "Menyatakan kemampuan dan tindakan."],
  ["Pengalaman", ["～たことがあります", "～たことがありません"], "Menyatakan pengalaman masa lalu."],
  ["Bentuk Biasa", ["～と～ます", "～ますから"], "Mengubah kalimat sopan ke bentuk biasa."],
  ["Pendapat", ["～と思います", "～と言います"], "Menyampaikan pendapat dan perkataan."],
  ["Bentuk Nai", ["～ないでください", "～なければなりません"], "Larangan dan kewajiban."],
  ["Bentuk Kondisional と", ["～と", "～ば"], "Menyatakan syarat yang otomatis terjadi."],
  ["Memberi dan Menerima", ["あげます", "もらいます"], "Memahami arah pemberian."],
  ["Bentuk Te", ["～てから", "～てしまいます"], "Urutan tindakan dan penyelesaian."],
  ["Bentuk Kausalitas", ["～てください", "～てもらいます"], "Meminta bantuan secara lebih sopan."],
  ["Penggunaan ～ています", ["～てから", "～ています"], "Menjelaskan perubahan dan kebiasaan."],
  ["Bentuk かもしれません", ["～かもしれません", "～でしょう"], "Menyatakan kemungkinan dan perkiraan."],
  ["Pilihan dengan ～たり", ["～たり～たり", "～たことがあります"], "Menyebutkan beberapa contoh tindakan."],
  ["Bentuk Kondisional たら", ["～たら", "～たらいいです"], "Kondisi hipotetis dan saran."],
  ["Kemungkinan", ["～かもしれません", "～でしょう"], "Membedakan dugaan dan kemungkinan."],
  ["Saran", ["～ほうがいいです", "～ませんか"], "Memberi saran dan ajakan."],
  ["Niat dan Rencana", ["～つもりです", "～予定です"], "Menyatakan rencana."],
  ["Bentuk Pasif", ["～られる", "～は～に"], "Menyatakan kalimat pasif."],
  ["Kalimat Sebab Akibat", ["～ので", "～から"], "Menjelaskan alasan secara objektif atau subjektif."],
  ["Cara Melakukan", ["～方", "～のは"], "Menjelaskan cara penggunaan."],
  ["Menyampaikan Informasi", ["～そうです", "～そうです・kelihatannya"], "Isyarat kabar dan penampilan."],
  ["Perintah dan Larangan", ["～なさい", "～てはいけません"], "Perintah tegas dan larangan."],
  ["Mandat dan Aturan", ["～なくてはいけません", "～なくてもいいです"], "Kewajiban dan kewajiban yang dihapus."],
  ["Tujuan dan Penggunaan", ["～ようにします", "～ようになります"], "Tujuan dan perubahan kemampuan."],
  ["Memberi Penjelasan", ["～ために", "～によって"], "Tujuan, sebab, dan metode."],
  ["Menggunakan ～てくる", ["～てくる", "～ていく"], "Perubahan menuju masa depan atau arah tindakan."],
  ["Ungkapan Waktu", ["～間に", "～間"], "Durasi dan batas waktu."],
  ["Perbandingan Cara", ["～より～ほど", "～くらい"], "Tingkat perbandingan."],
  ["Waktu dan Kondisi", ["～たとたんに", "～うちに"], "Titik perubahan dan kesempatan."],
  ["Hasil dan Dugaan", ["～ようです", "～らしいです"], "Kesimpulan berdasarkan penampilan atau sumber."],
  ["Subjek Klausa", ["～の", "～こと"], "Nominalisasi kata kerja."],
  ["Pengandaian", ["～ばいいです", "～なら"], "Saran dan pengandaian situasional."],
  ["Ungkapan Panjang", ["～ところです", "～ばかりです"], "Tahap tindakan dan frekuensi."],
  ["Kesimpulan", ["～はずです", "～わけです"], "Harapan logis dan penjelasan."]
];

const bunpouCatalog = [
  [["N は N です","N は N です","Kata benda + は + kata benda + です","Menyatakan identitas atau keadaan.","私 は 学生 です。"],["N は N ではありません","N は N ではありません","N は N じゃありません","Menyatakan negasi sopan.","私は先生ではありません。"],["N は N ですか","N は N ですか","Kalimat + か","Menanyakan identitas.","田中さんは先生ですか。"]],
  [["これ・それ・あれ","これ / それ / あれ","Kata tunjuk + kata benda","Membedakan jarak pembicara dan lawan bicara.","これは本です。"],["この・その・あの","この N / その N / あの N","Kata tunjuk + benda","Menentukan posisi benda yang dibicarakan.","その本はいくらですか。"]],
  [["ここ・そこ・あそこ","ここ / そこ / あそこ","Kata tunjuk tempat","Menentukan tempat relatif terhadap pembicara.","ここは図書館です。"],["どこ","どこ","どこ + ですか","Menanyakan tempat.","駅はどこですか。"]],
  [["～時～分","～時 / ～分","Waktu + 助数詞","Menyatakan jam dan menit.","今、八時十分です。"],["～から～まで","Nから～まで","Asal sampai tujuan/waktu","Menyatakan rentang.","九時から五時まで勉強します。"]],
  [["Vますへ行きます","行きます・来ます・帰ります","Tempatへ移動の動詞","Menyatakan perpindahan.","学校へ行きます。"],["～に行きます","～ます・辞書形 + に","Tujuan + に + 行きます","Menyatakan tujuan kegiatan.","本を買いに行きます。"]],
  [["NをVます","N を Vます","Objek を kata kerja","Menandai objek langsung.","パンを食べます。"],["Nをします","N をします","Kegiatan をします","Menyatakan melakukan kegiatan.","日本語を勉強します。"]],
  [["で（手段）","NでVます","Alat/saranaで","Menunjukkan alat atau sarana.","電車で行きます。"],["どこで","どこでVます","Tempatで","Menanyakan tempat kegiatan.","図書館で勉強します。"]],
  [["～があります","N が あります","Benda が あります","Menyatakan keberadaan benda.","机に本があります。"],["～がいます","Orang・hewan が います","Makhluk hidup がいます","Menyatakan keberadaan makhluk hidup.","庭に猫がいます。"]],
  [["NがV","N が Vます","Ga sebagai subjek","Menandai subjek atau hal baru.","田中さんが来ます。"],["Nが～です","Nが形容詞です","Subjek が kata sifat","Menyatakan sifat atau kesukaan.","このりんごがおいしいです。"]],
  [["あります・います","あります / います","Benda／makhluk + があります／います","Membedakan keberadaan benda dan makhluk hidup.","部屋に机があります。"],["NにNがあります","Tempat に benda があります","Keberadaan dalam lokasi","Menunjukkan letak sesuatu.","駅の近くに銀行があります。"]],
  [["～つ・助数詞","～つ / ～枚 / ～人","Bilangan + satuan","Menghitung benda sesuai satuan.","りんごを三つ買います。"],["～時間","～時間","Durasi + 時間","Menyatakan lamanya waktu.","二時間勉強します。"]],
  [["～より～","NはNより～です","Pembanding は N より sifat","Menyatakan perbandingan.","東京は大阪より大きいです。"],["～の中で～がいちばん","Nの中で～がいちばん","Di antara～ paling","Menentukan yang paling.","果物の中でりんごがいちばん好きです。"]],
  [["～たいです","Vます + たいです","Keinginan melakukan","Mengungkapkan keinginan pembicara.","寿司を食べたいです。"],["～がほしいです","N がほしいです","Keinginan memiliki","Mengungkapkan keinginan memiliki benda.","新しい時計がほしいです。"]],
  [["～てください","Vてください","Permintaan sopan","Meminta seseorang melakukan sesuatu.","窓を開けてください。"],["～てもいいです","Vて + もいいです","Perizinan","Menanyakan atau memberikan izin.","ここで写真を撮ってもいいです。"]],
  [["～ています","Vて + います","Aktivitas sedang atau keadaan","Menyatakan proses atau keadaan berlanjut.","今、勉強しています。"],["～ています（経験）","Vて + います","Keadaan hasil tindakan","Menyatakan posisi atau status.","大阪に住んでいます。"]],
  [["い形容詞","～いです / ～くないです","Predikat kata sifat i","Menyatakan sifat benda.","今日は寒いです。"],["な形容詞","～です / ～ではありません","Predikat kata sifat na","Menyatakan sifat benda.","部屋は静かです。"]],
  [["～に行きます","Vます + に行きます","Tujuan + に","Menyatakan tujuan perpindahan.","友達に会いに行きます。"],["～たいです","Vたい","Keinginan","Menggabungkan tujuan dan keinginan.","日本へ旅行したいです。"]],
  [["辞書形","V辞書形","Bentuk kamus","Menyatakan kemampuan dan kemungkinan.","読む / 見る / 来る"],["ことができます","V辞書形 + ことができます","Kemampuan","Menyatakan dapat melakukan.","日本語を読むことができます。"]],
  [["～たことがあります","Vたことがあります","Pengalaman","Menyatakan pengalaman pernah terjadi.","富士山に登ったことがあります。"],["～たことがありません","Vたことがありません","Negasi pengalaman","Menyatakan tidak pernah.","寿司を食べたことがありません。"]],
  [["Bentuk biasa","普通形","Bentuk kamus／ない／た／なかった","Digunakan sebelum ～と思います","Menyusun pendapat.","明日は休むと思います。"],["～から","Bentuk biasa + から","Alasan","Menjelaskan sebab secara subjektif.","疲れたから休みます。"]],
  [["～と思います","Bentuk biasa + と思います","Pendapat","Menyampaikan pikiran pembicara.","雨だと思います。"],["～と言います","Nと/普通形と言います","Kutipan atau perkataan","Menyampaikan ujaran orang lain.","田中さんは来ると言います。"]],
  [["～ないでください","Vないでください","Larangan sopan","Meminta jangan melakukan.","ここで写真を撮らないでください。"],["～なければなりません","Vない→なければなりません","Kewajiban","Menegaskan keharusan.","毎日勉強しなければなりません。"]],
  [["～と","Kalimat と","Kondisi otomatis","Menyatakan akibat yang pasti.","春になると花が咲きます。"],["～ば","Vば / Aければ / Nなら","Pengandaian","Menghubungkan syarat dengan hasil.","安ければ買います。"]],
  [["あげます・もらいます","あげます／もらいます／くれます","Arah pemberian","Menentukan arah memberi dan menerima.","友達に本をあげます。"],["～てあげます","Vてあげます","Melakukan untuk orang lain","Menjelaskan tindakan pemberian.","荷物を持ってあげます。"]],
  [["～てから","Vてから","Urutan","Menyatakan setelah tindakan pertama.","勉強してから寝ます。"],["～てしまいます","Vてしまいます","Hasil selesai atau penyesalan","Menyatakan penyelesaian atau rasa menyesal.","宿題をしてしまいました。"]],
  [["～てもらいます","Vて + もらいます","Meminta jasa","Penerima melakukan tindakan untuk pembicara.","友達に直してもらいます。"],["～てあげます","Vてあげます","Memberi jasa","Pembicara melakukan untuk orang lain.","荷物を持ってあげます。"]],
  [["～ています（perubahan）","Vて + います","Kondisi berlanjut","Menyatakan kebiasaan atau keadaan.","この店は毎日開いています。"],["～てから","Vてから","Setelah menjadi","Menunjukkan urutan perubahan.","大阪に来てから一年目です。"]],
  [["～でしょう","普通形 + でしょう","Dugaan sopan","Menyatakan perkiraan.","明日は雨でしょう。"],["～かもしれません","普通形 + かもしれません","Kemungkinan","Menyatakan kemungkinan kurang pasti.","彼は来るかもしれません。"]],
  [["～たり～たりします","VたりVたりします","Beberapa contoh","Menyebutkan beberapa tindakan.","週末は映画を見たり買い物をしたりします。"],["～たり～たり～","AたりNたり","Contoh keadaan","Menyatakan beberapa sifat atau keadaan.","部屋は静かだったり暑かったりします。"]],
  [["～たら","Vたら / Aかったら / Nなら","Kondisi hipotetis","Menyatakan syarat yang belum tentu.","時間があったら電話します。"],["～たらいいです","～たらいいです","Saran","Memberi saran berdasarkan situasi.","早く寝たらいいです。"]],
  [["～かもしれません","N/A/普通形 + かもしれません","Kemungkinan","Menyatakan kemungkinan.","道は混むかもしれません。"],["～でしょう","～でしょう","Perkiraan","Menyatakan perkiraan sopan.","明日は晴れるでしょう。"]],
  [["～ほうがいいです","Vた/ないほうがいいです","Saran","Menyarankan pilihan terbaik.","薬を飲んだほうがいいです。"],["～ませんか","Vませんか","Ajakan","Mengajak atau menawarkan.","一緒に行きませんか。"]],
  [["～つもりです","V辞書形/ない形 + つもりです","Rencana","Menyatakan niat pembicara.","留学するつもりです。"],["～予定です","V辞書形予定です","Rencana jadwal","Menyatakan rencana terjadwal.","明日は試験を受ける予定です。"]],
  [["～られます","Vられる / Vれる","Bentuk pasif","Menandai subjek menerima tindakan.","先生に褒められました。"],["～は～に～","NはNにVられます","Subjek pasif","Menunjukkan objek menerima dampak.","私のカメラを友達に壊された。"]],
  [["～ので","Bentuk biasa + ので","Alasan objektif","Menjelaskan alasan secara halus.","雨なので休みます。"],["～から","Bentuk biasa + から","Alasan subjektif","Menjelaskan alasan personal.","忙しいから行きません。"]],
  [["～方","Vます stem + 方","Cara melakukan","Menjelaskan cara melakukan tindakan.","漢字の読み方を教えます。"],["～のは～です","N/Vのは","Nominalisasi","Menempatkan tindakan sebagai topik.","使うのは簡単です。"]],
  [["～そうです","Ukarata + そうです","Kelihatannya","Menilai penampilan.","おいしそうです。"],["～そうです（情報）","普通形 + そうです","Menurut kabar","Menyampaikan informasi yang didengar.","雨が降るそうです。"]],
  [["～なさい","Vます stem + なさい","Perintah sopan-tegas","Memberi perintah kepada bawahan.","宿題をしなさい。"],["～てはいけません","Vてはいけません","Larangan","Menentukan larangan.","ここで走ってはいけません。"]],
  [["～なくてもいいです","Vない→なくてもいいです","Tidak perlu","Menegaskan bahwa kewajiban dapat dihapus.","明日来なくてもいいです。"],["～なくてはいけません","Vなくてはいけません","Harus","Menegaskan kewajiban.","薬を飲まなくてはいけません。"]],
  [["～ようにします","辞書形/ない形 + ようにします","Usaha berkelanjutan","Menetapkan kebiasaan atau tujuan.","毎日練習するようにします。"],["～ようになります","辞書形/ない形 + ようになります","Perubahan kemampuan","Menyatakan perubahan menjadi mampu.","日本語が話せるようになります。"]],
  [["～ために","Nの/普通形 + ために","Tujuan","Menjelaskan tujuan atau manfaat.","健康のために走ります。"],["～によって","Nによって","Metode/sumber/perbedaan","Menjelaskan cara atau penyebab.","季節によって食べ物が違います。"]],
  [["～てくる","Vてくる","Perubahan menuju pembicara","Menyatakan perubahan muncul atau mendekat.","雨が降ってきました。"],["～ていく","Vていく","Perubahan menuju masa depan","Menyatakan proses berlanjut.","町がきれいになっていきます。"]],
  [["～間","～間","Durasi penuh","Menyatakan kegiatan selama periode.","授業の間に寝ません。"],["～間に","～間に","Dalam periode","Menunjukkan kegiatan terjadi dalam batas waktu.","休みの間に宿題をします。"]],
  [["～くらい","Nくらい / Vくらい","Perkiraan tingkat","Menyatakan perkiraan atau standar.","三時間くらいかかります。"],["～ほど","Nほど / Vほど","Sebanding tingkat","Membandingkan tingkat tinggi/rendah.","先週ほど暑くありません。"]],
  [["～たとたんに","Vたとたんに","Begitu... langsung","Menunjukkan perubahan segera.","ドアを開けたとたんに猫が出ました。"],["～うちに","V辞書形/ている/ないうちに","Sebelum kesempatan berakhir","Menyarankan bertindak dalam kesempatan.","明るいうちに帰ります。"]],
  [["～ようです","Bentuk biasa + ようです","Kesimpulan berdasarkan indera","Menarik kesimpulan dari keadaan.","雨が降っているようです。"],["～らしいです","N/A/普通形 + らしいです","Kesimpulan berdasarkan informasi","Menilai berdasarkan ciri atau kabar.","彼は忙しいらしいです。"]],
  [["～の","V普通形 + の","Nominalisasi","Mengubah kata kerja menjadi benda.","日本へ行くのが好きです。"],["～こと","V辞書形 + こと","Nominalisasi peraturan","Menunjukkan hal atau kewajiban.","毎朝運動することは大切です。"]],
  [["～なら","Nなら / V普通形なら","Kondisi situasional","Menanggapi kondisi lawan bicara.","東京なら新幹線が便利です。"],["～ばいいです","Vば / Aければ / Nなら","Saran","Memberi saran kondisi.","時間があれば電話してもいいです。"]],
  [["～ところです","Vている/た/辞書形 + ところです","Tahap tindakan","Membedakan sebelum, sedang, atau sesudah.","今、食べるところです。"],["～ばかりです","Vてばかりいます","Kecenderungan berulang","Menunjukkan hanya melakukan hal yang sama.","遊んでばかりいます。"]],
  [["～はずです","V普通形 + はずです","Harapan logis","Menyatakan kesimpulan wajar.","試験は明日のはずです。"],["～わけです","V普通形 + わけです","Penjelasan kesimpulan","Menjelaskan alasan yang terungkap.","だから休みだったわけです。"]]
];

const chapterCombinedExamples = [
  [
    ["私は学生です。","Watashi wa gakusei desu.","Saya adalah pelajar/mahasiswa.","N は N です"],
    ["私は先生ではありません。","Watashi wa sensei dewa arimasen.","Saya bukan guru.","N は N ではありません"],
    ["田中さんは先生ですか。","Tanaka-san wa sensei desu ka.","Apakah Tanaka seorang guru?","N は N ですか"],
    ["私は会社員です。","Watashi wa kaishain desu.","Saya karyawan perusahaan.","N は N です"],
    ["ミラーさんはアメリカ人です。","Miraa-san wa Amerikajin desu.","Miller orang Amerika.","N は N です"],
    ["サントスさんは学生です。","Santosu-san wa gakusei desu.","Santos adalah pelajar/mahasiswa.","N は N です"],
    ["山田さんは先生です。","Yamada-san wa sensei desu.","Yamada adalah guru.","N は N です"],
    ["私は日本人ではありません。","Watashi wa nihonjin dewa arimasen.","Saya bukan orang Jepang.","N は N ではありません"],
    ["あの人は医者ですか。","Ano hito wa isha desu ka.","Apakah orang itu dokter?","N は N ですか"],
    ["ミラーさんは会社員ですか。","Miraa-san wa kaishain desu ka.","Apakah Miller karyawan perusahaan?","N は N ですか"]
  ],
  ["これは本です。","Kore wa hon desu."],
  ["ここは図書館です。","Koko wa toshokan desu."],
  ["今、八時十分です。","Ima, hachi-ji juppun desu."],
  ["学校へ行きます。","Gakkou e ikimasu."],
  ["パンを食べます。","Pan o tabemasu."],
  ["電車で行きます。","Densha de ikimasu."],
  ["机に本があります。","Tsukue ni hon ga arimasu."],
  ["田中さんが来ます。","Tanaka-san ga kimasu."],
  ["部屋に机があります。","Heya ni tsukue ga arimasu."],
  ["りんごを三つ買います。","Ringo o mittsu kaimasu."],
  ["東京は大阪より大きいです。","Tokyo wa Osaka yori ookii desu."],
  ["寿司を食べたいです。","Sushi o tabetai desu."],
  ["窓を開けてください。","Mado o akete kudasai."],
  ["今、勉強しています。","Ima, benkyou shite imasu."],
  ["今日は寒いです。","Kyou wa samui desu."],
  ["友達に会いに行きます。","Tomodachi ni ai ni ikimasu."],
  ["読む・見る・来る","Yomu・miru・kuru."],
  ["富士山に登ったことがあります。","Fujisan ni nobotta koto ga arimasu."],
  ["明日は休むと思います。","Ashita wa yasumu to omoimasu."],
  ["雨だと思います。","Ame da to omoimasu."],
  ["ここで写真を撮らないでください。","Koko de shashin o toranaide kudasai."],
  ["春になると花が咲きます。","Haru ni naru to hana ga sakimasu."],
  ["友達に本をあげます。","Tomodachi ni hon o agemasu."],
  ["勉強してから寝ます。","Benkyou shite kara nemasu."],
  ["友達に直してもらいます。","Tomodachi ni naoshite moraimasu."],
  ["この店は毎日開いています。","Kono mise wa mainichi aite imasu."],
  ["明日は雨でしょう。","Ashita wa ame deshou."],
  ["週末は映画を見たり買い物をしたりします。","Shuumatsu wa eiga o mitari kaimono o shitari shimasu."],
  ["時間があったら電話します。","Jikan ga attara denwa shimasu."],
  ["道は混むかもしれません。","Michi wa komu kamoshiremasen."],
  ["薬を飲んだほうがいいです。","Kusuri o nonda hou ga ii desu."],
  ["留学するつもりです。","Ryuugaku suru tsumori desu."],
  ["先生に褒められました。","Sensei ni homeraremashita."],
  ["雨なので休みます。","Ame na node yasumimasu."],
  ["漢字の読み方を教えます。","Kanji no yomikata o oshiemasu."],
  ["おいしそうです。","Oishisou desu."],
  ["宿題をしなさい。","Shukudai o shinasai."],
  ["明日来なくてもいいです。","Ashita konakute mo ii desu."],
  ["毎日練習するようにします。","Mainichi renshuu suru you ni shimasu."],
  ["健康のために走ります。","Kenkou no tame ni hashirimasu."],
  ["雨が降ってきました。","Ame ga futte kimashita."],
  ["授業の間に寝ません。","Jugyou no aida ni nemasen."],
  ["三時間くらいかかります。","San-jikan kurai kakarimasu."],
  ["ドアを開けたとたんに猫が出ました。","Doa o aketa totan ni neko ga demashita."],
  ["雨が降っているようです。","Ame ga futte iru you desu."],
  ["日本へ行くのが好きです。","Nihon e iku no ga suki desu."],
  ["東京なら新幹線が便利です。","Tokyo nara shinkansen ga benri desu."],
  ["今、食べるところです。","Ima, taberu tokoro desu."],
  ["試験は明日のはずです。","Shiken wa ashita no hazu desu."]
];

const chapterExtraExamples = [
  [],
  [
    ["それは辞書です。","Sore wa jisho desu.","Itu kamus."],
    ["あの本は日本語の本です。","Ano hon wa nihongo no hon desu.","Buku itu adalah buku bahasa Jepang."]
  ],
  [
    ["受付はどこですか。","Uketsuke wa doko desu ka.","Resepsionis ada di mana?"],
    ["食堂はこちらです。","Shokudou wa kochira desu.","Kantin ada di sebelah sini."]
  ],
  [
    ["今、七時です。","Ima, shichi-ji desu.","Sekarang pukul tujuh."],
    ["銀行は九時から三時までです。","Ginkou wa ku-ji kara san-ji made desu.","Bank buka dari pukul sembilan sampai pukul tiga."]
  ],
  [
    ["日曜日に京都へ行きます。","Nichiyoubi ni Kyoto e ikimasu.","Hari Minggu saya pergi ke Kyoto."],
    ["友達が日本へ来ます。","Tomodachi ga Nihon e kimasu.","Teman datang ke Jepang."]
  ],
  [
    ["毎朝コーヒーを飲みます。","Maiasa koohii o nomimasu.","Setiap pagi saya minum kopi."],
    ["新聞を読みます。","Shinbun o yomimasu.","Saya membaca koran."]
  ],
  [
    ["はしでご飯を食べます。","Hashi de gohan o tabemasu.","Saya makan nasi dengan sumpit."],
    ["バスで会社へ行きます。","Basu de kaisha e ikimasu.","Saya pergi ke kantor dengan bus."]
  ],
  [
    ["部屋にテレビがあります。","Heya ni terebi ga arimasu.","Ada televisi di kamar."],
    ["庭に犬がいます。","Niwa ni inu ga imasu.","Ada anjing di halaman."]
  ],
  [
    ["だれが料理をしますか。","Dare ga ryouri o shimasu ka.","Siapa yang memasak?"],
    ["私は日本語が好きです。","Watashi wa Nihongo ga suki desu.","Saya suka bahasa Jepang."]
  ],
  [
    ["机の上に本があります。","Tsukue no ue ni hon ga arimasu.","Ada buku di atas meja."],
    ["公園に子どもがいます。","Kouen ni kodomo ga imasu.","Ada anak-anak di taman."]
  ],
  [
    ["りんごを五つください。","Ringo o itsutsu kudasai.","Tolong beri saya lima apel."],
    ["毎日三時間勉強します。","Mainichi san-jikan benkyou shimasu.","Saya belajar tiga jam setiap hari."]
  ],
  [
    ["日本はインドネシアより涼しいです。","Nihon wa Indoneshia yori suzushii desu.","Jepang lebih sejuk daripada Indonesia."],
    ["この店が一番安いです。","Kono mise ga ichiban yasui desu.","Toko ini yang paling murah."]
  ],
  [
    ["水が飲みたいです。","Mizu ga nomitai desu.","Saya ingin minum air."],
    ["新しい車がほしいです。","Atarashii kuruma ga hoshii desu.","Saya ingin memiliki mobil baru."]
  ],
  [
    ["名前を書いてください。","Namae o kaite kudasai.","Tolong tulis nama."],
    ["ここで写真を撮ってもいいです。","Koko de shashin o totte mo ii desu.","Boleh mengambil foto di sini."]
  ],
  [
    ["今、ご飯を食べています。","Ima, gohan o tabete imasu.","Sekarang saya sedang makan."],
    ["東京に住んでいます。","Tokyo ni sunde imasu.","Saya tinggal di Tokyo."]
  ],
  [
    ["この本は面白いです。","Kono hon wa omoshiroi desu.","Buku ini menarik."],
    ["この町は静かです。","Kono machi wa shizuka desu.","Kota ini tenang."]
  ],
  [
    ["日本料理を食べに行きます。","Nihon-ryouri o tabe ni ikimasu.","Saya pergi untuk makan masakan Jepang."],
    ["映画を見に行きたいです。","Eiga o mi ni ikitai desu.","Saya ingin pergi menonton film."]
  ],
  [
    ["漢字を読むことができます。","Kanji o yomu koto ga dekimasu.","Saya bisa membaca kanji."],
    ["ピアノを弾くことができます。","Piano o hiku koto ga dekimasu.","Saya bisa bermain piano."]
  ],
  [
    ["京都へ行ったことがあります。","Kyoto e itta koto ga arimasu.","Saya pernah pergi ke Kyoto."],
    ["納豆を食べたことがありません。","Nattou o tabeta koto ga arimasen.","Saya belum pernah makan natto."]
  ],
  [
    ["今日は休みだと思います。","Kyou wa yasumi da to omoimasu.","Saya pikir hari ini libur."],
    ["彼は来ないと思います。","Kare wa konai to omoimasu.","Saya pikir dia tidak datang."]
  ],
  [
    ["明日は雨だと思います。","Ashita wa ame da to omoimasu.","Saya pikir besok akan hujan."],
    ["先生は来ると言いました。","Sensei wa kuru to iimashita.","Guru berkata akan datang."]
  ],
  [
    ["ここでたばこを吸わないでください。","Koko de tabako o suwanaide kudasai.","Tolong jangan merokok di sini."],
    ["毎日薬を飲まなければなりません。","Mainichi kusuri o nomanakereba narimasen.","Saya harus minum obat setiap hari."]
  ],
  [
    ["このボタンを押すとドアが開きます。","Kono botan o osu to doa ga akimasu.","Jika tombol ini ditekan, pintu akan terbuka."],
    ["時間があれば行きます。","Jikan ga areba ikimasu.","Kalau ada waktu, saya akan pergi."]
  ],
  [
    ["妹にプレゼントをあげます。","Imouto ni purezento o agemasu.","Saya memberikan hadiah kepada adik perempuan."],
    ["友達に日本語を教えてもらいました。","Tomodachi ni Nihongo o oshiete moraimashita.","Saya diajari bahasa Jepang oleh teman."]
  ],
  [
    ["ご飯を食べてから勉強します。","Gohan o tabete kara benkyou shimasu.","Saya belajar setelah makan."],
    ["財布を忘れてしまいました。","Saifu o wasurete shimaimashita.","Saya tidak sengaja lupa membawa dompet."]
  ],
  [
    ["友達に荷物を持ってもらいました。","Tomodachi ni nimotsu o motte moraimashita.","Saya dibantu teman membawakan barang."],
    ["妹に宿題を教えてあげます。","Imouto ni shukudai o oshiete agemasu.","Saya membantu adik perempuan mengerjakan PR."]
  ],
  [
    ["店は九時に開いています。","Mise wa ku-ji ni aite imasu.","Toko buka pukul sembilan."],
    ["日本に来てから日本語を勉強しています。","Nihon ni kite kara Nihongo o benkyou shite imasu.","Sejak datang ke Jepang, saya belajar bahasa Jepang."]
  ],
  [
    ["明日は晴れるでしょう。","Ashita wa hareru deshou.","Besok mungkin cerah."],
    ["午後は雪が降るかもしれません。","Gogo wa yuki ga furu kamoshiremasen.","Mungkin akan turun salju pada sore hari."]
  ],
  [
    ["週末は掃除したり買い物したりします。","Shuumatsu wa souji shitari kaimono shitari shimasu.","Akhir pekan saya melakukan hal seperti bersih-bersih dan berbelanja."],
    ["休みの日は本を読んだりします。","Yasumi no hi wa hon o yondari shimasu.","Saat libur saya melakukan hal seperti membaca buku."]
  ],
  [
    ["雨が降ったら、家にいます。","Ame ga futtara, ie ni imasu.","Kalau hujan, saya akan di rumah."],
    ["わからなかったら、先生に聞いてください。","Wakaranakattara, sensei ni kiite kudasai.","Kalau tidak mengerti, silakan bertanya kepada guru."]
  ],
  [
    ["電車が遅れるかもしれません。","Densha ga okureru kamoshiremasen.","Kereta mungkin terlambat."],
    ["彼はもう帰ったでしょう。","Kare wa mou kaetta deshou.","Dia mungkin sudah pulang."]
  ],
  [
    ["早く病院へ行ったほうがいいです。","Hayaku byouin e itta hou ga ii desu.","Sebaiknya segera pergi ke rumah sakit."],
    ["一緒に昼ご飯を食べませんか。","Issho ni hirugohan o tabemasen ka.","Maukah makan siang bersama? "]
  ],
  [
    ["来年日本へ留学するつもりです。","Rainen Nihon e ryuugaku suru tsumori desu.","Saya berniat belajar di Jepang tahun depan."],
    ["週末は家で休む予定です。","Shuumatsu wa ie de yasumu yotei desu.","Saya berencana beristirahat di rumah akhir pekan ini."]
  ],
  [
    ["私は先生に褒められました。","Watashi wa sensei ni homeraremashita.","Saya dipuji oleh guru."],
    ["弟は母に起こされました。","Otouto wa haha ni okosaremashita.","Adik laki-laki dibangunkan oleh ibu."]
  ],
  [
    ["用事があるので先に帰ります。","Youji ga aru node saki ni kaerimasu.","Karena ada urusan, saya pulang lebih dulu."],
    ["忙しいから行けません。","Isogashii kara ikemasen.","Karena sibuk, saya tidak bisa pergi."]
  ],
  [
    ["この漢字の読み方を教えてください。","Kono kanji no yomikata o oshiete kudasai.","Tolong ajari cara membaca kanji ini."],
    ["駅までの行き方を知っています。","Eki made no ikikata o shitte imasu.","Saya tahu cara pergi ke stasiun."]
  ],
  [
    ["この料理は辛そうです。","Kono ryouri wa karasou desu.","Masakan ini kelihatannya pedas."],
    ["田中さんは忙しそうです。","Tanaka-san wa isogashisou desu.","Tanaka kelihatannya sibuk."]
  ],
  [
    ["早く起きなさい。","Hayaku okinasai.","Bangunlah lebih awal."],
    ["ここで泳いではいけません。","Koko de oyoide wa ikemasen.","Tidak boleh berenang di sini."]
  ],
  [
    ["明日は来なくてもいいです。","Ashita wa konakute mo ii desu.","Besok tidak perlu datang."],
    ["薬を飲まなくてはいけません。","Kusuri o nomanakute wa ikemasen.","Harus minum obat."]
  ],
  [
    ["野菜を食べるようにしています。","Yasai o taberu you ni shite imasu.","Saya berusaha membiasakan diri makan sayur."],
    ["漢字が読めるようになりました。","Kanji ga yomeru you ni narimashita.","Saya sudah menjadi bisa membaca kanji."]
  ],
  [
    ["健康のために毎朝歩きます。","Kenkou no tame ni maiasa arukimasu.","Saya berjalan kaki setiap pagi demi kesehatan."],
    ["日本語を勉強するために日本へ来ました。","Nihongo o benkyou suru tame ni Nihon e kimashita.","Saya datang ke Jepang untuk belajar bahasa Jepang."]
  ],
  [
    ["暖かくなってきました。","Atatakaku natte kimashita.","Cuaca mulai menjadi hangat."],
    ["これから人が増えていきます。","Kore kara hito ga fuete ikimasu.","Mulai sekarang jumlah orang akan terus bertambah."]
  ],
  [
    ["休みの間に旅行します。","Yasumi no aida ni ryokou shimasu.","Saya bepergian selama masa libur."],
    ["授業の間、静かにしてください。","Jugyou no aida, shizuka ni shite kudasai.","Tolong tenang selama pelajaran."]
  ],
  [
    ["駅まで十分くらいです。","Eki made juppun kurai desu.","Kira-kira sepuluh menit sampai stasiun."],
    ["昨日ほど寒くありません。","Kinou hodo samuku arimasen.","Tidak sedingin kemarin."]
  ],
  [
    ["家を出たとたん、雨が降りました。","Ie o deta totan, ame ga furimashita.","Begitu keluar rumah, hujan turun."],
    ["若いうちにいろいろ勉強したいです。","Wakai uchi ni iroiro benkyou shitai desu.","Saya ingin belajar banyak hal selagi masih muda."]
  ],
  [
    ["彼は学生のようです。","Kare wa gakusei no you desu.","Sepertinya dia mahasiswa."],
    ["田中さんは来ないらしいです。","Tanaka-san wa konai rashii desu.","Kabarnya Tanaka tidak datang."]
  ],
  [
    ["歌を歌うのが好きです。","Uta o utau no ga suki desu.","Saya suka bernyanyi."],
    ["毎日歩くことは体にいいです。","Mainichi aruku koto wa karada ni ii desu.","Berjalan kaki setiap hari baik untuk tubuh."]
  ],
  [
    ["東京に行くなら新幹線が便利です。","Tokyo ni iku nara shinkansen ga benri desu.","Kalau pergi ke Tokyo, Shinkansen praktis."],
    ["安ければ買います。","Yasukereba kaimasu.","Kalau murah, saya akan membelinya."]
  ],
  [
    ["今、出かけるところです。","Ima, dekakeru tokoro desu.","Saya baru akan berangkat sekarang."],
    ["昼ご飯を食べたばかりです。","Hirugohan o tabeta bakari desu.","Saya baru saja makan siang."]
  ],
  [
    ["彼はもう帰ったはずです。","Kare wa mou kaetta hazu desu.","Seharusnya dia sudah pulang."],
    ["明日は雨のはずです。","Ashita wa ame no hazu desu.","Besok seharusnya hujan."]
  ]
];

const chapterMoreExamples = [
  [],
  [
    ["それは私の本です。","Sore wa watashi no hon desu.","Itu buku saya."],
    ["この辞書は日本語の辞書です。","Kono jisho wa Nihongo no jisho desu.","Kamus ini adalah kamus bahasa Jepang."],
    ["あの方は先生です。","Ano kata wa sensei desu.","Orang itu adalah guru."],
    ["これは何ですか。","Kore wa nan desu ka.","Ini apa?"],
    ["そのかばんは私のです。","Sono kaban wa watashi no desu.","Tas itu milik saya."],
    ["あれはだれの傘ですか。","Are wa dare no kasa desu ka.","Itu payung siapa?"],
    ["この時計は田中さんのです。","Kono tokei wa Tanaka-san no desu.","Jam ini milik Tanaka."]
  ],
  [
    ["銀行はどこですか。","Ginkou wa doko desu ka.","Bank ada di mana?"],
    ["トイレはあそこです。","Toire wa asoko desu.","Toilet ada di sana."],
    ["こちらは受付です。","Kochira wa uketsuke desu.","Sebelah sini adalah resepsionis."],
    ["エレベーターはどちらですか。","Erebeetaa wa dochira desu ka.","Lift ada di sebelah mana?"],
    ["食堂は二階です。","Shokudou wa ni-kai desu.","Kantin ada di lantai dua."],
    ["先生はあちらです。","Sensei wa achira desu.","Guru ada di sebelah sana."],
    ["売り場は何階ですか。","Uriba wa nan-gai desu ka.","Bagian penjualan ada di lantai berapa?"]
  ],
  [
    ["毎朝六時に起きます。","Maiasa roku-ji ni okimasu.","Saya bangun pukul enam setiap pagi."],
    ["昨日、勉強しました。","Kinou, benkyou shimashita.","Kemarin saya belajar."],
    ["日曜日は働きません。","Nichiyoubi wa hatarakimasen.","Hari Minggu saya tidak bekerja."],
    ["銀行は何時からですか。","Ginkou wa nan-ji kara desu ka.","Bank mulai buka pukul berapa?"],
    ["授業は九時から十二時までです。","Jugyou wa ku-ji kara juu-ni ji made desu.","Pelajaran berlangsung dari pukul sembilan sampai dua belas."],
    ["毎晩十一時に寝ます。","Maiban juu-ichi ji ni nemasu.","Saya tidur pukul sebelas setiap malam."],
    ["昼休みは一時までです。","Hiruyasumi wa ichi-ji made desu.","Istirahat siang sampai pukul satu."]
  ],
  [
    ["毎日学校へ行きます。","Mainichi gakkou e ikimasu.","Saya pergi ke sekolah setiap hari."],
    ["七時に家を出ます。","Shichi-ji ni ie o demasu.","Saya berangkat dari rumah pukul tujuh."],
    ["友達と京都へ行きます。","Tomodachi to Kyoto e ikimasu.","Saya pergi ke Kyoto bersama teman."],
    ["父は会社へ行きました。","Chichi wa kaisha e ikimashita.","Ayah pergi ke kantor."],
    ["妹はバスで学校へ来ます。","Imouto wa basu de gakkou e kimasu.","Adik perempuan datang ke sekolah naik bus."],
    ["何時に帰りますか。","Nan-ji ni kaerimasu ka.","Pukul berapa kamu pulang?"],
    ["明日、東京へ行きません。","Ashita, Tokyo e ikimasen.","Besok saya tidak pergi ke Tokyo."]
  ],
  [
    ["毎朝、牛乳を飲みます。","Maiasa, gyuunyuu o nomimasu.","Saya minum susu setiap pagi."],
    ["図書館で本を読みます。","Toshokan de hon o yomimasu.","Saya membaca buku di perpustakaan."],
    ["晩ご飯を食べました。","Bangohan o tabemashita.","Saya sudah makan malam."],
    ["音楽を聞きます。","Ongaku o kikimasu.","Saya mendengarkan musik."],
    ["手紙を書きません。","Tegami o kakimasen.","Saya tidak menulis surat."],
    ["毎晩テレビを見ます。","Maiban terebi o mimasu.","Saya menonton televisi setiap malam."],
    ["日本語を勉強します。","Nihongo o benkyou shimasu.","Saya belajar bahasa Jepang."]
  ],
  [
    ["はしで魚を食べます。","Hashi de sakana o tabemasu.","Saya makan ikan dengan sumpit."],
    ["日本語で手紙を書きます。","Nihongo de tegami o kakimasu.","Saya menulis surat dalam bahasa Jepang."],
    ["電車で会社へ行きます。","Densha de kaisha e ikimasu.","Saya pergi ke kantor dengan kereta."],
    ["はさみで紙を切ります。","Hasami de kami o kirimasu.","Saya memotong kertas dengan gunting."],
    ["何で名前を書きますか。","Nani de namae o kakimasu ka.","Dengan apa kamu menulis nama?"],
    ["友達と日本語で話します。","Tomodachi to Nihongo de hanashimasu.","Saya berbicara dalam bahasa Jepang dengan teman."],
    ["自転車で駅へ行きます。","Jitensha de eki e ikimasu.","Saya pergi ke stasiun dengan sepeda."]
  ],
  [
    ["机の上に時計があります。","Tsukue no ue ni tokei ga arimasu.","Ada jam di atas meja."],
    ["冷蔵庫に牛乳があります。","Reizouko ni gyuunyuu ga arimasu.","Ada susu di kulkas."],
    ["教室に学生がいます。","Kyoushitsu ni gakusei ga imasu.","Ada siswa di ruang kelas."],
    ["公園に猫がいます。","Kouen ni neko ga imasu.","Ada kucing di taman."],
    ["部屋に電話があります。","Heya ni denwa ga arimasu.","Ada telepon di kamar."],
    ["庭に子どもがいます。","Niwa ni kodomo ga imasu.","Ada anak-anak di halaman."],
    ["かばんの中に鍵があります。","Kaban no naka ni kagi ga arimasu.","Ada kunci di dalam tas."]
  ],
  [
    ["だれが来ますか。","Dare ga kimasu ka.","Siapa yang datang?"],
    ["山田さんが来ます。","Yamada-san ga kimasu.","Yamada yang datang."],
    ["私は音楽が好きです。","Watashi wa ongaku ga suki desu.","Saya suka musik."],
    ["妹は犬が好きです。","Imouto wa inu ga suki desu.","Adik perempuan saya suka anjing."],
    ["どちらが田中さんですか。","Dochira ga Tanaka-san desu ka.","Yang mana Tanaka?"],
    ["日本語が少しわかります。","Nihongo ga sukoshi wakarimasu.","Saya sedikit mengerti bahasa Jepang."],
    ["だれが料理を作りますか。","Dare ga ryouri o tsukurimasu ka.","Siapa yang membuat masakan?"]
  ],
  [
    ["箱の中に写真があります。","Hako no naka ni shashin ga arimasu.","Ada foto di dalam kotak."],
    ["駅の前に銀行があります。","Eki no mae ni ginkou ga arimasu.","Ada bank di depan stasiun."],
    ["教室に先生がいます。","Kyoushitsu ni sensei ga imasu.","Ada guru di ruang kelas."],
    ["木の下に犬がいます。","Ki no shita ni inu ga imasu.","Ada anjing di bawah pohon."],
    ["冷蔵庫の中に卵があります。","Reizouko no naka ni tamago ga arimasu.","Ada telur di dalam kulkas."],
    ["近くに郵便局があります。","Chikaku ni yuubinkyoku ga arimasu.","Ada kantor pos di dekat sini."],
    ["部屋の外に人がいます。","Heya no soto ni hito ga imasu.","Ada orang di luar kamar."]
  ],
  [
    ["みかんを三つ買いました。","Mikan o mittsu kaimashita.","Saya membeli tiga jeruk."],
    ["切手を五枚ください。","Kitte o go-mai kudasai.","Tolong beri saya lima perangko."],
    ["学生が四人います。","Gakusei ga yo-nin imasu.","Ada empat siswa."],
    ["毎日二時間日本語を勉強します。","Mainichi ni-jikan Nihongo o benkyou shimasu.","Saya belajar bahasa Jepang dua jam setiap hari."],
    ["りんごをいくつ食べましたか。","Ringo o ikutsu tabemashita ka.","Berapa apel yang kamu makan?"],
    ["写真を三枚撮りました。","Shashin o san-mai torimashita.","Saya mengambil tiga foto."],
    ["家族は五人です。","Kazoku wa go-nin desu.","Keluarga saya terdiri dari lima orang."]
  ],
  [
    ["大阪は東京より小さいです。","Osaka wa Tokyo yori chiisai desu.","Osaka lebih kecil daripada Tokyo."],
    ["電車はバスより速いです。","Densha wa basu yori hayai desu.","Kereta lebih cepat daripada bus."],
    ["一年で春がいちばん好きです。","Ichinen de haru ga ichiban suki desu.","Dalam setahun, saya paling suka musim semi."],
    ["日本料理の中で寿司がいちばん好きです。","Nihon-ryouri no naka de sushi ga ichiban suki desu.","Di antara masakan Jepang, saya paling suka sushi."],
    ["今日は昨日より暑いです。","Kyou wa kinou yori atsui desu.","Hari ini lebih panas daripada kemarin."],
    ["この町はあの町より静かです。","Kono machi wa ano machi yori shizuka desu.","Kota ini lebih tenang daripada kota itu."],
    ["果物の中で何がいちばん好きですか。","Kudamono no naka de nani ga ichiban suki desu ka.","Buah apa yang paling kamu suka?"]
  ],
  [
    ["冷たい水が飲みたいです。","Tsumetai mizu ga nomitai desu.","Saya ingin minum air dingin."],
    ["日本へ行きたいです。","Nihon e ikitai desu.","Saya ingin pergi ke Jepang."],
    ["新しいパソコンがほしいです。","Atarashii pasokon ga hoshii desu.","Saya ingin komputer baru."],
    ["休みがほしいです。","Yasumi ga hoshii desu.","Saya ingin waktu libur."],
    ["何を食べたいですか。","Nani o tabetai desu ka.","Apa yang ingin kamu makan?"],
    ["日本語の辞書がほしいです。","Nihongo no jisho ga hoshii desu.","Saya ingin kamus bahasa Jepang."],
    ["今日は早く帰りたいです。","Kyou wa hayaku kaeritai desu.","Hari ini saya ingin pulang lebih awal."]
  ],
  [
    ["ここに名前を書いてください。","Koko ni namae o kaite kudasai.","Tolong tulis nama di sini."],
    ["窓を閉めてください。","Mado o shimete kudasai.","Tolong tutup jendela."],
    ["この資料を見てもいいですか。","Kono shiryou o mite mo ii desu ka.","Bolehkah saya melihat dokumen ini?"],
    ["ここに座ってもいいです。","Koko ni suwatte mo ii desu.","Boleh duduk di sini."],
    ["もう一度言ってください。","Mou ichido itte kudasai.","Tolong katakan sekali lagi."],
    ["辞書を使ってもいいですか。","Jisho o tsukatte mo ii desu ka.","Bolehkah saya menggunakan kamus?"],
    ["少し待ってください。","Sukoshi matte kudasai.","Tolong tunggu sebentar."]
  ],
  [
    ["母は今料理をしています。","Haha wa ima ryouri o shite imasu.","Ibu sedang memasak sekarang."],
    ["子どもたちは公園で遊んでいます。","Kodomotachi wa kouen de asonde imasu.","Anak-anak sedang bermain di taman."],
    ["私は大阪に住んでいます。","Watashi wa Osaka ni sunde imasu.","Saya tinggal di Osaka."],
    ["兄は結婚しています。","Ani wa kekkon shite imasu.","Kakak laki-laki saya sudah menikah."],
    ["雨が降っています。","Ame ga futte imasu.","Hujan sedang turun."],
    ["田中さんは眼鏡をかけています。","Tanaka-san wa megane o kakete imasu.","Tanaka memakai kacamata."],
    ["今、電話で話しています。","Ima, denwa de hanashite imasu.","Sekarang saya sedang berbicara lewat telepon."]
  ],
  [
    ["この車は新しいです。","Kono kuruma wa atarashii desu.","Mobil ini baru."],
    ["この町はにぎやかです。","Kono machi wa nigiyaka desu.","Kota ini ramai."],
    ["今日はあまり寒くないです。","Kyou wa amari samukunai desu.","Hari ini tidak terlalu dingin."],
    ["私の部屋はきれいです。","Watashi no heya wa kirei desu.","Kamar saya bersih."],
    ["この料理はおいしくないです。","Kono ryouri wa oishikunai desu.","Masakan ini tidak enak."],
    ["京都は静かな町です。","Kyoto wa shizuka na machi desu.","Kyoto adalah kota yang tenang."],
    ["その映画は有名です。","Sono eiga wa yuumei desu.","Film itu terkenal."]
  ],
  [
    ["友達に会いに駅へ行きます。","Tomodachi ni ai ni eki e ikimasu.","Saya pergi ke stasiun untuk bertemu teman."],
    ["服を買いにデパートへ行きます。","Fuku o kai ni depaato e ikimasu.","Saya pergi ke department store untuk membeli pakaian."],
    ["日本で働きたいです。","Nihon de hatarakitai desu.","Saya ingin bekerja di Jepang."],
    ["海で泳ぎたいです。","Umi de oyogitai desu.","Saya ingin berenang di laut."],
    ["映画を見に友達と行きます。","Eiga o mi ni tomodachi to ikimasu.","Saya pergi bersama teman untuk menonton film."],
    ["来月、旅行したいです。","Raigetsu, ryokou shitai desu.","Bulan depan saya ingin berwisata."],
    ["昼ご飯を食べに行きませんか。","Hirugohan o tabe ni ikimasen ka.","Maukah pergi makan siang?"]
  ],
  [
    ["ひらがなを書くことができます。","Hiragana o kaku koto ga dekimasu.","Saya bisa menulis hiragana."],
    ["一人で料理することができます。","Hitori de ryouri suru koto ga dekimasu.","Saya bisa memasak sendiri."],
    ["漢字を読むことができますか。","Kanji o yomu koto ga dekimasu ka.","Bisakah kamu membaca kanji?"],
    ["自転車に乗ることができます。","Jitensha ni noru koto ga dekimasu.","Saya bisa mengendarai sepeda."],
    ["日本語で話すことができます。","Nihongo de hanasu koto ga dekimasu.","Saya bisa berbicara dalam bahasa Jepang."],
    ["この機械を使うことができます。","Kono kikai o tsukau koto ga dekimasu.","Saya bisa menggunakan mesin ini."],
    ["泳ぐことができません。","Oyogu koto ga dekimasen.","Saya tidak bisa berenang."]
  ],
  [
    ["北海道へ行ったことがあります。","Hokkaidou e itta koto ga arimasu.","Saya pernah pergi ke Hokkaido."],
    ["日本の料理を作ったことがあります。","Nihon no ryouri o tsukutta koto ga arimasu.","Saya pernah memasak masakan Jepang."],
    ["富士山を見たことがあります。","Fujisan o mita koto ga arimasu.","Saya pernah melihat Gunung Fuji."],
    ["馬に乗ったことがありません。","Uma ni notta koto ga arimasen.","Saya belum pernah menunggang kuda."],
    ["歌舞伎を見たことがありますか。","Kabuki o mita koto ga arimasu ka.","Apakah kamu pernah menonton kabuki?"],
    ["一人で旅行したことがあります。","Hitori de ryokou shita koto ga arimasu.","Saya pernah bepergian sendiri."],
    ["日本で働いたことがありません。","Nihon de hataraita koto ga arimasen.","Saya belum pernah bekerja di Jepang."]
  ],
  [
    ["明日は雨だと思います。","Ashita wa ame da to omoimasu.","Saya pikir besok hujan."],
    ["彼は来ないと思います。","Kare wa konai to omoimasu.","Saya pikir dia tidak datang."],
    ["この店は高いと思います。","Kono mise wa takai to omoimasu.","Saya pikir toko ini mahal."],
    ["田中さんは学生だと思います。","Tanaka-san wa gakusei da to omoimasu.","Saya pikir Tanaka adalah mahasiswa."],
    ["明日、雪が降ると思います。","Ashita, yuki ga furu to omoimasu.","Saya pikir besok akan turun salju."],
    ["この問題は簡単だと思います。","Kono mondai wa kantan da to omoimasu.","Saya pikir soal ini mudah."],
    ["私は彼が正しいと思います。","Watashi wa kare ga tadashii to omoimasu.","Saya pikir dia benar."]
  ],
  [
    ["先生は明日来ると言いました。","Sensei wa ashita kuru to iimashita.","Guru berkata akan datang besok."],
    ["母は忙しいと言いました。","Haha wa isogashii to iimashita.","Ibu berkata sedang sibuk."],
    ["田中さんは休むと言っています。","Tanaka-san wa yasumu to itte imasu.","Tanaka mengatakan akan beristirahat."],
    ["彼は日本へ行くと言いました。","Kare wa Nihon e iku to iimashita.","Dia berkata akan pergi ke Jepang."],
    ["友達はこの映画が面白いと言いました。","Tomodachi wa kono eiga ga omoshiroi to iimashita.","Teman berkata film ini menarik."],
    ["先生は宿題が多いと言いました。","Sensei wa shukudai ga ooi to iimashita.","Guru berkata PR-nya banyak."],
    ["彼女は今日は来ないと言いました。","Kanojo wa kyou wa konai to iimashita.","Dia berkata tidak datang hari ini."]
  ],
  [
    ["ここで写真を撮らないでください。","Koko de shashin o toranaide kudasai.","Tolong jangan mengambil foto di sini."],
    ["遅く起きないでください。","Osoku okinaide kudasai.","Tolong jangan bangun terlambat."],
    ["毎日漢字を勉強しなければなりません。","Mainichi kanji o benkyou shinakereba narimasen.","Saya harus belajar kanji setiap hari."],
    ["薬を飲まなければなりません。","Kusuri o nomanakereba narimasen.","Saya harus minum obat."],
    ["この部屋に入らないでください。","Kono heya ni hairanaide kudasai.","Tolong jangan masuk ke ruangan ini."],
    ["明日、早く来なければなりません。","Ashita, hayaku konakereba narimasen.","Besok saya harus datang lebih awal."],
    ["ここで食べないでください。","Koko de tabenaide kudasai.","Tolong jangan makan di sini."]
  ],
  [
    ["春になると桜が咲きます。","Haru ni naru to sakura ga sakimasu.","Saat musim semi tiba, bunga sakura mekar."],
    ["このボタンを押すとドアが開きます。","Kono botan o osu to doa ga akimasu.","Jika tombol ini ditekan, pintu terbuka."],
    ["時間があれば手伝います。","Jikan ga areba tetsudaimasu.","Kalau ada waktu, saya akan membantu."],
    ["安ければ買います。","Yasukereba kaimasu.","Kalau murah, saya akan membeli."],
    ["雨が降ると道が混みます。","Ame ga furu to michi ga komimasu.","Kalau hujan, jalanan menjadi macet."],
    ["暇なら映画を見ます。","Hima nara eiga o mimasu.","Kalau senggang, saya menonton film."],
    ["駅に着くと電話してください。","Eki ni tsuku to denwa shite kudasai.","Kalau sudah tiba di stasiun, tolong telepon."]
  ],
  [
    ["妹に本をあげました。","Imouto ni hon o agemashita.","Saya memberikan buku kepada adik perempuan."],
    ["友達に写真を見せてもらいました。","Tomodachi ni shashin o misete moraimashita.","Saya diperlihatkan foto oleh teman."],
    ["先生が辞書を貸してくれました。","Sensei ga jisho o kashite kuremashita.","Guru meminjamkan kamus kepada saya."],
    ["母に花をあげます。","Haha ni hana o agemasu.","Saya memberikan bunga kepada ibu."],
    ["友達に日本語を教えてもらいます。","Tomodachi ni Nihongo o oshiete moraimasu.","Saya meminta teman mengajari bahasa Jepang."],
    ["兄が駅まで送ってくれました。","Ani ga eki made okutte kuremashita.","Kakak laki-laki mengantar saya sampai stasiun."],
    ["私は妹にケーキを作ってあげました。","Watashi wa imouto ni keeki o tsukutte agemashita.","Saya membuatkan kue untuk adik perempuan."]
  ],
  [
    ["宿題をしてから寝ます。","Shukudai o shite kara nemasu.","Saya tidur setelah mengerjakan PR."],
    ["昼ご飯を食べてから出かけます。","Hirugohan o tabete kara dekakemasu.","Saya pergi keluar setelah makan siang."],
    ["財布をなくしてしまいました。","Saifu o nakushite shimaimashita.","Saya tidak sengaja kehilangan dompet."],
    ["ケーキを全部食べてしまいました。","Keeki o zenbu tabete shimaimashita.","Saya terlanjur menghabiskan semua kue."],
    ["シャワーを浴びてから勉強します。","Shawaa o abite kara benkyou shimasu.","Saya belajar setelah mandi."],
    ["電車に傘を忘れてしまいました。","Densha ni kasa o wasurete shimaimashita.","Saya tidak sengaja meninggalkan payung di kereta."],
    ["仕事が終わってから電話します。","Shigoto ga owatte kara denwa shimasu.","Saya menelepon setelah pekerjaan selesai."]
  ],
  [
    ["友達に宿題を手伝ってもらいました。","Tomodachi ni shukudai o tetsudatte moraimashita.","Saya dibantu teman mengerjakan PR."],
    ["母に駅まで送ってもらいます。","Haha ni eki made okutte moraimasu.","Saya akan diantar ibu sampai stasiun."],
    ["私は弟に日本語を教えてあげます。","Watashi wa otouto ni Nihongo o oshiete agemasu.","Saya mengajari bahasa Jepang kepada adik laki-laki."],
    ["先生に作文を直してもらいました。","Sensei ni sakubun o naoshite moraimashita.","Karangan saya diperbaiki oleh guru."],
    ["友達の荷物を持ってあげました。","Tomodachi no nimotsu o motte agemashita.","Saya membantu membawakan barang teman."],
    ["父に新しい自転車を買ってもらいました。","Chichi ni atarashii jitensha o katte moraimashita.","Ayah membelikan saya sepeda baru."],
    ["妹に漢字を教えてあげます。","Imouto ni kanji o oshiete agemasu.","Saya mengajari kanji kepada adik perempuan."]
  ],
  [
    ["店は毎朝九時に開いています。","Mise wa maiasa ku-ji ni aite imasu.","Toko buka pukul sembilan setiap pagi."],
    ["父は東京に住んでいます。","Chichi wa Tokyo ni sunde imasu.","Ayah tinggal di Tokyo."],
    ["日本に来てから一年になります。","Nihon ni kite kara ichinen ni narimasu.","Sudah setahun sejak saya datang ke Jepang."],
    ["窓が開いています。","Mado ga aite imasu.","Jendelanya terbuka."],
    ["毎日この道を通っています。","Mainichi kono michi o tootte imasu.","Saya melewati jalan ini setiap hari."],
    ["結婚してから大阪に住んでいます。","Kekkon shite kara Osaka ni sunde imasu.","Sejak menikah, saya tinggal di Osaka."],
    ["電気がついています。","Denki ga tsuite imasu.","Lampunya menyala."]
  ],
  [
    ["午後は晴れるでしょう。","Gogo wa hareru deshou.","Sore nanti mungkin cerah."],
    ["彼は遅れるかもしれません。","Kare wa okureru kamoshiremasen.","Dia mungkin terlambat."],
    ["明日は寒いでしょう。","Ashita wa samui deshou.","Besok mungkin dingin."],
    ["電車はもう出たかもしれません。","Densha wa mou deta kamoshiremasen.","Kereta mungkin sudah berangkat."],
    ["日曜日は雨でしょう。","Nichiyoubi wa ame deshou.","Hari Minggu mungkin hujan."],
    ["田中さんは来ないかもしれません。","Tanaka-san wa konai kamoshiremasen.","Tanaka mungkin tidak datang."],
    ["この店は休みかもしれません。","Kono mise wa yasumi kamoshiremasen.","Toko ini mungkin tutup."]
  ],
  [
    ["週末は映画を見たり買い物をしたりします。","Shuumatsu wa eiga o mitari kaimono o shitari shimasu.","Akhir pekan saya melakukan hal seperti menonton film dan berbelanja."],
    ["休みの日は掃除したり料理したりします。","Yasumi no hi wa souji shitari ryouri shitari shimasu.","Saat libur saya melakukan hal seperti bersih-bersih dan memasak."],
    ["京都で写真を撮ったりお土産を買ったりしました。","Kyoto de shashin o tottari omiyage o kattari shimashita.","Di Kyoto saya melakukan hal seperti mengambil foto dan membeli oleh-oleh."],
    ["日曜日は本を読んだり音楽を聞いたりします。","Nichiyoubi wa hon o yondari ongaku o kiitari shimasu.","Hari Minggu saya melakukan hal seperti membaca buku dan mendengarkan musik."],
    ["公園を歩いたり友達と話したりしました。","Kouen o aruitari tomodachi to hanashitari shimashita.","Saya melakukan hal seperti berjalan di taman dan berbicara dengan teman."],
    ["旅行で泳いだり山に登ったりしました。","Ryokou de oyoidari yama ni nobottari shimashita.","Saat berwisata saya melakukan hal seperti berenang dan mendaki gunung."],
    ["家でテレビを見たり昼寝したりします。","Ie de terebi o mitari hirune shitari shimasu.","Di rumah saya melakukan hal seperti menonton TV dan tidur siang."]
  ],
  [
    ["時間があったら映画を見ます。","Jikan ga attara eiga o mimasu.","Kalau ada waktu, saya menonton film."],
    ["雨が降ったら出かけません。","Ame ga futtara dekakemasen.","Kalau hujan, saya tidak pergi keluar."],
    ["わからなかったら先生に聞いてください。","Wakaranakattara sensei ni kiite kudasai.","Kalau tidak mengerti, silakan bertanya kepada guru."],
    ["安かったらこの靴を買います。","Yasukattara kono kutsu o kaimasu.","Kalau murah, saya akan membeli sepatu ini."],
    ["駅に着いたら電話します。","Eki ni tsuitara denwa shimasu.","Saya akan menelepon setelah tiba di stasiun."],
    ["暇だったら手伝ってください。","Hima dattara tetsudatte kudasai.","Kalau senggang, tolong bantu saya."],
    ["日本へ行ったら京都を見たいです。","Nihon e ittara Kyoto o mitai desu.","Kalau pergi ke Jepang, saya ingin melihat Kyoto."]
  ],
  [
    ["明日は雪が降るかもしれません。","Ashita wa yuki ga furu kamoshiremasen.","Besok mungkin turun salju."],
    ["彼女はもう帰ったでしょう。","Kanojo wa mou kaetta deshou.","Dia mungkin sudah pulang."],
    ["この道は危ないかもしれません。","Kono michi wa abunai kamoshiremasen.","Jalan ini mungkin berbahaya."],
    ["あの人は先生でしょう。","Ano hito wa sensei deshou.","Orang itu mungkin guru."],
    ["電車はすぐ来るでしょう。","Densha wa sugu kuru deshou.","Kereta mungkin segera datang."],
    ["明日は忙しいかもしれません。","Ashita wa isogashii kamoshiremasen.","Besok mungkin sibuk."],
    ["田中さんは知っているでしょう。","Tanaka-san wa shitte iru deshou.","Tanaka mungkin tahu."]
  ],
  [
    ["頭が痛いなら早く寝たほうがいいです。","Atama ga itai nara hayaku neta hou ga ii desu.","Kalau sakit kepala, sebaiknya tidur lebih awal."],
    ["疲れたときは休んだほうがいいです。","Tsukareta toki wa yasunda hou ga ii desu.","Kalau lelah, sebaiknya beristirahat."],
    ["一緒に昼ご飯を食べませんか。","Issho ni hirugohan o tabemasen ka.","Maukah makan siang bersama?"],
    ["今晩、映画を見ませんか。","Konban, eiga o mimasen ka.","Maukah menonton film malam ini?"],
    ["薬を飲んだほうがいいですよ。","Kusuri o nonda hou ga ii desu yo.","Sebaiknya minum obat."],
    ["週末に海へ行きませんか。","Shuumatsu ni umi e ikimasen ka.","Maukah pergi ke laut akhir pekan ini?"],
    ["野菜をもっと食べたほうがいいです。","Yasai o motto tabeta hou ga ii desu.","Sebaiknya makan lebih banyak sayur."]
  ],
  [
    ["来年日本へ行くつもりです。","Rainen Nihon e iku tsumori desu.","Saya berniat pergi ke Jepang tahun depan."],
    ["週末は家で休む予定です。","Shuumatsu wa ie de yasumu yotei desu.","Saya berencana beristirahat di rumah akhir pekan ini."],
    ["大学で経済を勉強するつもりです。","Daigaku de keizai o benkyou suru tsumori desu.","Saya berniat belajar ekonomi di universitas."],
    ["会議は午後二時に始まる予定です。","Kaigi wa gogo ni-ji ni hajimaru yotei desu.","Rapat dijadwalkan mulai pukul dua siang."],
    ["今年は車を買わないつもりです。","Kotoshi wa kuruma o kawanai tsumori desu.","Tahun ini saya berniat tidak membeli mobil."],
    ["来月引っ越す予定です。","Raigetsu hikkosu yotei desu.","Saya berencana pindah bulan depan."],
    ["夏休みに国へ帰るつもりです。","Natsuyasumi ni kuni e kaeru tsumori desu.","Saya berniat pulang ke negara asal saat liburan musim panas."]
  ],
  [
    ["私は先生に褒められました。","Watashi wa sensei ni homeraremashita.","Saya dipuji oleh guru."],
    ["弟は母に起こされました。","Otouto wa haha ni okosaremashita.","Adik laki-laki dibangunkan oleh ibu."],
    ["この小説は多くの人に読まれています。","Kono shousetsu wa ooku no hito ni yomarete imasu.","Novel ini dibaca oleh banyak orang."],
    ["会議は三時に開かれます。","Kaigi wa san-ji ni hirakaremasu.","Rapat diadakan pukul tiga."],
    ["私は雨に降られました。","Watashi wa ame ni furaremashita.","Saya kehujanan."],
    ["この寺は千年前に建てられました。","Kono tera wa sen-nen mae ni tateraremashita.","Kuil ini dibangun seribu tahun lalu."],
    ["名前は入口に書かれています。","Namae wa iriguchi ni kakarete imasu.","Nama tertulis di pintu masuk."]
  ],
  [
    ["用事があるので先に帰ります。","Youji ga aru node saki ni kaerimasu.","Karena ada urusan, saya pulang lebih dulu."],
    ["忙しいから行けません。","Isogashii kara ikemasen.","Karena sibuk, saya tidak bisa pergi."],
    ["雨が降っているので出かけません。","Ame ga futte iru node dekakemasen.","Karena sedang hujan, saya tidak pergi keluar."],
    ["時間がないからタクシーで行きます。","Jikan ga nai kara takushii de ikimasu.","Karena tidak ada waktu, saya pergi naik taksi."],
    ["頭が痛いので早く帰ります。","Atama ga itai node hayaku kaerimasu.","Karena sakit kepala, saya pulang lebih awal."],
    ["この店は安いからよく来ます。","Kono mise wa yasui kara yoku kimasu.","Karena toko ini murah, saya sering datang."],
    ["明日は試験なので勉強します。","Ashita wa shiken na node benkyou shimasu.","Karena besok ada ujian, saya belajar."]
  ],
  [
    ["この漢字の読み方を教えてください。","Kono kanji no yomikata o oshiete kudasai.","Tolong ajari cara membaca kanji ini."],
    ["駅までの行き方を知っています。","Eki made no ikikata o shitte imasu.","Saya tahu cara pergi ke stasiun."],
    ["この機械の使い方を説明します。","Kono kikai no tsukaikata o setsumei shimasu.","Saya menjelaskan cara menggunakan mesin ini."],
    ["この言葉の意味を調べます。","Kono kotoba no imi o shirabemasu.","Saya mencari arti kata ini."],
    ["料理の作り方を習いました。","Ryouri no tsukurikata o naraimashita.","Saya belajar cara membuat masakan."],
    ["ここで待つのは簡単です。","Koko de matsu no wa kantan desu.","Menunggu di sini itu mudah."],
    ["朝早く起きるのは大変です。","Asa hayaku okiru no wa taihen desu.","Bangun pagi-pagi itu berat."]
  ],
  [
    ["このケーキは甘そうです。","Kono keeki wa amasou desu.","Kue ini kelihatannya manis."],
    ["外は寒そうです。","Soto wa samusou desu.","Di luar kelihatannya dingin."],
    ["田中さんは元気そうです。","Tanaka-san wa genki sou desu.","Tanaka kelihatannya sehat."],
    ["雨が降るそうです。","Ame ga furu sou desu.","Katanya hujan akan turun."],
    ["あの店の料理はおいしいそうです。","Ano mise no ryouri wa oishii sou desu.","Katanya masakan di toko itu enak."],
    ["この荷物は重そうです。","Kono nimotsu wa omosou desu.","Barang ini kelihatannya berat."],
    ["彼は来月結婚するそうです。","Kare wa raigetsu kekkon suru sou desu.","Kabarnya dia akan menikah bulan depan."]
  ],
  [
    ["早く起きなさい。","Hayaku okinasai.","Bangunlah lebih awal."],
    ["ここで泳いではいけません。","Koko de oyoide wa ikemasen.","Tidak boleh berenang di sini."],
    ["よく聞きなさい。","Yoku kikinasai.","Dengarkan baik-baik."],
    ["この部屋に入ってはいけません。","Kono heya ni haitte wa ikemasen.","Tidak boleh masuk ke ruangan ini."],
    ["野菜を食べなさい。","Yasai o tabenasai.","Makanlah sayur."],
    ["ここで写真を撮ってはいけません。","Koko de shashin o totte wa ikemasen.","Tidak boleh mengambil foto di sini."],
    ["宿題を忘れてはいけません。","Shukudai o wasurete wa ikemasen.","Tidak boleh lupa mengerjakan PR."]
  ],
  [
    ["明日は来なくてもいいです。","Ashita wa konakute mo ii desu.","Besok tidak perlu datang."],
    ["薬を飲まなくてはいけません。","Kusuri o nomanakute wa ikemasen.","Harus minum obat."],
    ["全部食べなくてもいいです。","Zenbu tabenakute mo ii desu.","Tidak perlu makan semuanya."],
    ["毎日練習しなくてはいけません。","Mainichi renshuu shinakute wa ikemasen.","Harus berlatih setiap hari."],
    ["明日は働かなくてもいいです。","Ashita wa hatarakanakute mo ii desu.","Besok tidak perlu bekerja."],
    ["パスポートを持って行かなくてはいけません。","Pasupooto o motte ikanakute wa ikemasen.","Harus membawa paspor."],
    ["急がなくてもいいですよ。","Isoganakute mo ii desu yo.","Tidak perlu terburu-buru."]
  ],
  [
    ["野菜を食べるようにしています。","Yasai o taberu you ni shite imasu.","Saya berusaha membiasakan diri makan sayur."],
    ["漢字が読めるようになりました。","Kanji ga yomeru you ni narimashita.","Saya sudah bisa membaca kanji."],
    ["毎日歩くようにしています。","Mainichi aruku you ni shite imasu.","Saya berusaha berjalan kaki setiap hari."],
    ["日本語で話せるようになりました。","Nihongo de hanaseru you ni narimashita.","Saya sudah bisa berbicara dalam bahasa Jepang."],
    ["夜遅く食べないようにしています。","Yoru osoku tabenai you ni shite imasu.","Saya berusaha tidak makan larut malam."],
    ["一人で買い物できるようになりました。","Hitori de kaimono dekiru you ni narimashita.","Saya sudah bisa berbelanja sendiri."],
    ["毎朝新聞を読むようにしています。","Maiasa shinbun o yomu you ni shite imasu.","Saya berusaha membaca koran setiap pagi."]
  ],
  [
    ["健康のために毎朝歩きます。","Kenkou no tame ni maiasa arukimasu.","Saya berjalan kaki setiap pagi demi kesehatan."],
    ["日本語を勉強するために日本へ来ました。","Nihongo o benkyou suru tame ni Nihon e kimashita.","Saya datang ke Jepang untuk belajar bahasa Jepang."],
    ["家族のために働いています。","Kazoku no tame ni hataraite imasu.","Saya bekerja demi keluarga."],
    ["試験に合格するために毎日勉強します。","Shiken ni goukaku suru tame ni mainichi benkyou shimasu.","Saya belajar setiap hari agar lulus ujian."],
    ["この機械によって作られました。","Kono kikai ni yotte tsukuraremashita.","Barang ini dibuat dengan mesin ini."],
    ["国によって習慣が違います。","Kuni ni yotte shuukan ga chigaimasu.","Kebiasaan berbeda-beda menurut negara."],
    ["健康のために野菜を食べます。","Kenkou no tame ni yasai o tabemasu.","Saya makan sayur demi kesehatan."]
  ],
  [
    ["暖かくなってきました。","Atatakaku natte kimashita.","Cuaca mulai menjadi hangat."],
    ["これから人が増えていきます。","Kore kara hito ga fuete ikimasu.","Mulai sekarang jumlah orang akan terus bertambah."],
    ["日本語が少しわかってきました。","Nihongo ga sukoshi wakatte kimashita.","Saya mulai sedikit mengerti bahasa Jepang."],
    ["これから町は変わっていきます。","Kore kara machi wa kawatte ikimasu.","Mulai sekarang kota ini akan terus berubah."],
    ["雨が止んできました。","Ame ga yande kimashita.","Hujan mulai reda."],
    ["子どもは大きくなっていきます。","Kodomo wa ookiku natte ikimasu.","Anak-anak akan terus bertumbuh."],
    ["だんだん寒くなってきました。","Dandan samuku natte kimashita.","Lambat laun cuaca mulai dingin."]
  ],
  [
    ["休みの間に旅行します。","Yasumi no aida ni ryokou shimasu.","Saya bepergian selama masa libur."],
    ["授業の間、静かにしてください。","Jugyou no aida, shizuka ni shite kudasai.","Tolong tenang selama pelajaran."],
    ["母が料理している間に宿題をします。","Haha ga ryouri shite iru aida ni shukudai o shimasu.","Saya mengerjakan PR selagi ibu memasak."],
    ["旅行している間、友達に会いました。","Ryokou shite iru aida, tomodachi ni aimashita.","Saya bertemu teman selama perjalanan."],
    ["夏休みの間に国へ帰ります。","Natsuyasumi no aida ni kuni e kaerimasu.","Saya pulang ke negara asal selama libur musim panas."],
    ["食事の間はテレビを見ません。","Shokuji no aida wa terebi o mimasen.","Saya tidak menonton TV selama makan."],
    ["留守の間に荷物が届きました。","Rusu no aida ni nimotsu ga todokimashita.","Paket tiba saat saya sedang tidak di rumah."]
  ],
  [
    ["駅まで十分くらいです。","Eki made juppun kurai desu.","Kira-kira sepuluh menit sampai stasiun."],
    ["昨日ほど寒くありません。","Kinou hodo samuku arimasen.","Tidak sedingin kemarin."],
    ["駅まで三キロくらいあります。","Eki made san-kiro kurai arimasu.","Jaraknya kira-kira tiga kilometer ke stasiun."],
    ["今年は去年ほど暑くありません。","Kotoshi wa kyonen hodo atsuku arimasen.","Tahun ini tidak sepanas tahun lalu."],
    ["この町には十万人ほど住んでいます。","Kono machi ni wa juu-man-nin hodo sunde imasu.","Sekitar seratus ribu orang tinggal di kota ini."],
    ["彼ほど日本語が上手ではありません。","Kare hodo Nihongo ga jouzu dewa arimasen.","Bahasa Jepang saya tidak semahir dia."],
    ["毎日一時間くらい歩きます。","Mainichi ichi-jikan kurai arukimasu.","Saya berjalan kaki sekitar satu jam setiap hari."]
  ],
  [
    ["家を出たとたん、雨が降りました。","Ie o deta totan, ame ga furimashita.","Begitu keluar rumah, hujan turun."],
    ["若いうちにいろいろ勉強したいです。","Wakai uchi ni iroiro benkyou shitai desu.","Saya ingin belajar banyak hal selagi masih muda."],
    ["ドアを開けたとたん、犬が飛び出しました。","Doa o aketa totan, inu ga tobidashimashita.","Begitu pintu dibuka, anjing berlari keluar."],
    ["忘れないうちにメモしてください。","Wasurenai uchi ni memo shite kudasai.","Tolong catat sebelum lupa."],
    ["立ち上がったとたん、目が回りました。","Tachiagatta totan, me ga mawarimashita.","Begitu berdiri, kepala saya terasa berputar."],
    ["温かいうちに食べてください。","Atatakai uchi ni tabete kudasai.","Tolong makan selagi masih hangat."],
    ["雨が止んだとたん、外へ出ました。","Ame ga yanda totan, soto e demashita.","Begitu hujan berhenti, saya keluar."]
  ],
  [
    ["彼は学生のようです。","Kare wa gakusei no you desu.","Sepertinya dia mahasiswa."],
    ["田中さんは来ないらしいです。","Tanaka-san wa konai rashii desu.","Kabarnya Tanaka tidak datang."],
    ["外は雨が降っているようです。","Soto wa ame ga futte iru you desu.","Sepertinya di luar sedang hujan."],
    ["あの店は有名らしいです。","Ano mise wa yuumei rashii desu.","Kabarnya toko itu terkenal."],
    ["彼女は疲れているようです。","Kanojo wa tsukarete iru you desu.","Sepertinya dia sedang lelah."],
    ["この辺は昔、工場だったらしいです。","Kono hen wa mukashi, koujou datta rashii desu.","Kabarnya daerah ini dahulu adalah kawasan pabrik."],
    ["電気が消えています。だれもいないようです。","Denki ga kiete imasu. Dare mo inai you desu.","Lampunya mati. Sepertinya tidak ada siapa-siapa."]
  ],
  [
    ["歌を歌うのが好きです。","Uta o utau no ga suki desu.","Saya suka bernyanyi."],
    ["毎日歩くことは体にいいです。","Mainichi aruku koto wa karada ni ii desu.","Berjalan kaki setiap hari baik untuk tubuh."],
    ["日本語を話すのは楽しいです。","Nihongo o hanasu no wa tanoshii desu.","Berbicara bahasa Jepang itu menyenangkan."],
    ["早く寝ることが大切です。","Hayaku neru koto ga taisetsu desu.","Tidur lebih awal itu penting."],
    ["料理を作るのが上手です。","Ryouri o tsukuru no ga jouzu desu.","Saya pandai memasak."],
    ["毎朝運動することにしています。","Maiasa undou suru koto ni shite imasu.","Saya menetapkan kebiasaan berolahraga setiap pagi."],
    ["友達と話すのが好きです。","Tomodachi to hanasu no ga suki desu.","Saya suka berbicara dengan teman."]
  ],
  [
    ["東京に行くなら新幹線が便利です。","Tokyo ni iku nara shinkansen ga benri desu.","Kalau pergi ke Tokyo, Shinkansen praktis."],
    ["安ければ買います。","Yasukereba kaimasu.","Kalau murah, saya akan membelinya."],
    ["日本料理ならこの店がおいしいです。","Nihon-ryouri nara kono mise ga oishii desu.","Kalau masakan Jepang, restoran ini enak."],
    ["時間があれば一緒に行きましょう。","Jikan ga areba issho ni ikimashou.","Kalau ada waktu, mari pergi bersama."],
    ["京都へ行くなら春がいいです。","Kyoto e iku nara haru ga ii desu.","Kalau pergi ke Kyoto, musim semi bagus."],
    ["近ければ歩いて行きます。","Chikakereba aruite ikimasu.","Kalau dekat, saya akan pergi berjalan kaki."],
    ["わからなければ聞いてください。","Wakaranakereba kiite kudasai.","Kalau tidak mengerti, silakan bertanya."]
  ],
  [
    ["今、出かけるところです。","Ima, dekakeru tokoro desu.","Saya baru akan berangkat sekarang."],
    ["昼ご飯を食べたばかりです。","Hirugohan o tabeta bakari desu.","Saya baru saja makan siang."],
    ["今、駅に着いたところです。","Ima, eki ni tsuita tokoro desu.","Saya baru saja tiba di stasiun."],
    ["これから会議を始めるところです。","Kore kara kaigi o hajimeru tokoro desu.","Rapat akan segera dimulai."],
    ["宿題を終えたばかりです。","Shukudai o oeta bakari desu.","Saya baru saja menyelesaikan PR."],
    ["母は料理をしているところです。","Haha wa ryouri o shite iru tokoro desu.","Ibu sedang memasak sekarang."],
    ["日本に来たばかりです。","Nihon ni kita bakari desu.","Saya baru saja datang ke Jepang."]
  ],
  [
    ["彼はもう帰ったはずです。","Kare wa mou kaetta hazu desu.","Seharusnya dia sudah pulang."],
    ["明日は雨のはずです。","Ashita wa ame no hazu desu.","Besok seharusnya hujan."],
    ["田中さんは知っているはずです。","Tanaka-san wa shitte iru hazu desu.","Seharusnya Tanaka tahu."],
    ["荷物は今日届くはずです。","Nimotsu wa kyou todoku hazu desu.","Paket seharusnya tiba hari ini."],
    ["会議は三時に終わるはずです。","Kaigi wa san-ji ni owaru hazu desu.","Rapat seharusnya selesai pukul tiga."],
    ["彼女はもう家にいるはずです。","Kanojo wa mou ie ni iru hazu desu.","Seharusnya dia sudah ada di rumah."],
    ["この電車は大阪へ行くはずです。","Kono densha wa Osaka e iku hazu desu.","Kereta ini seharusnya menuju Osaka."]
  ]
];

function getChapterExamples(index) {
  const baseExamples=chapterCombinedExamples[index]||[];
  const normalizedBase=Array.isArray(baseExamples[0])?baseExamples:baseExamples.length?[baseExamples]:[];
  return [
    ...normalizedBase,
    ...(chapterExtraExamples[index] || []),
    ...(chapterMoreExamples[index] || [])
  ];
}

const kaiwaCatalog = [
  ["A: はじめまして。わたしは田中です。／B: 田中さんですか。わたしはサントスです。","A: Senang berkenalan. Saya Tanaka. / B: Anda Tanaka? Saya Santos.","Perkenalan dan pola です。"],
  ["A: これは何ですか。／B: カメラです。／A: 日本のカメラですか。","A: Ini apa? / B: Kamera. / A: Kamera buatan Jepang?","Pola これ・それ・あれ dan ですか。"],
  ["A: 駅はどこですか。／B: あそこです。","A: Stasiun ada di mana? / B: Di sana.","Kata tunjuk tempat dan どこ。"],
  ["A: 今何時ですか。／B: ちょうど九時です。","A: Sekarang pukul berapa? / B: Tepat pukul sembilan.","Jam dan menit."],
  ["A: 来週どこへ行きますか。／B: 京都へ行きます。","A: Minggu depan pergi ke mana? / B: Saya pergi ke Kyoto.","へ dan kata kerja perpindahan."],
  ["A: 朝ごはんを食べますか。／B: はい、パンを食べます。","A: Apakah Anda makan sarapan? / B: Ya, saya makan roti.","Partikel を dan kebiasaan."],
  ["A: 京都へ電車で行きますか。／B: はい、電車で行きます。","A: Pergi ke Kyoto dengan kereta? / B: Ya, dengan kereta.","で sebagai alat/sarana."],
  ["A: 部屋に何がありますか。／B: テーブルがあります。","A: Apa ada di kamar? / B: Ada meja.","あります dan 何。"],
  ["A: 誰が来ますか。／B: 山田さんが来ます。","A: Siapa yang datang? / B: Tuan Yamada datang.","が sebagai subjek."],
  ["A: 駅の近くに何がありますか。／B: 銀行があります。","A: Apa yang ada dekat stasiun? / B: Ada bank.","あります dan tempat."],
  ["A: りんごをいくつ買いますか。／B: 三つ買います。","A: Membeli berapa apel? / B: Membeli tiga.","助数詞 dan いくつ。"],
  ["A: 日本と韓国、どちらが近いですか。／B: 韓国のほうが近いです。","A: Mana yang lebih dekat, Jepang atau Korea? / B: Korea lebih dekat.","Pembandingan."],
  ["A: 何が欲しいですか。／B: 新しいカメラが欲しいです。","A: Mau apa? / B: Saya ingin kamera baru.","～がほしいです dan ～たいです。"],
  ["A: 写真を撮ってもいいですか。／B: はい、撮ってもいいですよ。","A: Boleh mengambil foto? / B: Ya, boleh.","～てもいいです。"],
  ["A: 今、何をしていますか。／B: 日本語を勉強しています。","A: Sekarang sedang apa? / B: Sedang belajar bahasa Jepang.","～ています。"],
  ["A: この町は静かですか。／B: はい、とても静かです。","A: Kota ini tenang? / B: Ya, sangat tenang.","Kata sifat i dan na."],
  ["A: 土曜日、何をしに行きますか。／B: 本を買いに行きます。","A: Sabtu pergi melakukan apa? / B: Pergi membeli buku.","～に行きます。"],
  ["A: 何ができますか。／B: 日本語を話すことができます。","A: Bisa melakukan apa? / B: Bisa berbicara bahasa Jepang.","ことができます。"],
  ["A: 日本へ行ったことがありますか。／B: はい、一度あります。","A: Pernah ke Jepang? / B: Ya, pernah sekali.","～たことがあります。"],
  ["A: 明日パーティーに行きますか。／B: 疲れたから行きません。","A: Besok pergi pesta? / B: Saya tidak pergi karena lelah.","Bentuk biasa dan から。"],
  ["A: 明日は雨でしょうか。／B: 雨だと思います。","A: Besok hujan? / B: Saya pikir hujan.","～と思います."],
  ["A: ここで電話をしてもいいですか。／B: いいえ、ここで電話をしてはいけません。","A: Bolehkah menelepon di sini? / B: Tidak, menelepon di sini tidak boleh.","Meminta izin dan menyatakan larangan."],
  ["A: お金がなければ、どうしますか。／B: 家で勉強します。","A: Jika tidak ada uang, bagaimana? / B: Belajar di rumah.","～ば／～なら."],
  ["A: この本を貸しましょうか。／B: はい、お願いします。","A: Mau saya pinjamkan buku ini? / B: Ya, tolong.","Menawarkan bantuan dengan ～ましょうか."],
  ["A: 食べてから出かけますか。／B: はい、食べてから出かけます。","A: Pergi setelah makan? / B: Ya, setelah makan.","～てから."],
  ["A: 部屋を掃除してもらえますか。／B: はい、今掃除します。","A: Bisa tolong membersihkan kamar? / B: Ya, akan saya bersihkan sekarang.","Meminta bantuan dan menanggapi permintaan."],
  ["A: 最近、仕事は忙しいですか。／B: 毎日忙しくなっています。","A: Belakangan sibuk? / B: Setiap hari makin sibuk.","～ています."],
  ["A: 明日はどうでしょうか。／B: 雨かもしれません。","A: Besok bagaimana? / B: Mungkin hujan.","かもしれません."],
  ["A: 週末は何をしますか。／B: 買い物したり、本を読んだりします。","A: Akhir pekan melakukan apa? / B: Membeli barang atau membaca.","～たり."],
  ["A: 暇だったら遊びましょう。／B: いいですね。あとで電話します。","A: Kalau senggang, ayo bermain. / B: Boleh. Nanti saya telepon.","～たら untuk menyatakan syarat."],
  ["A: 駅までどのくらいですか。／B: 電車で三十分くらいです。","A: Ke stasiun sekitar berapa lama? / B: Sekitar 30 menit.","くらい."],
  ["A: 体調が悪いなら休んだほうがいいです。／B: そうですね。","A: Kalau kurang sehat, lebih baik istirahat. / B: Betul.","ほうがいい."],
  ["A: 来月日本へ行くつもりですか。／B: はい、行く予定です。","A: Berencana ke Jepang bulan depan? / B: Ya, sudah direncanakan.","つもり／予定."],
  ["A: この本は誰に書かれましたか。／B: 有名な作家に書かれました。","A: Buku ini ditulis oleh siapa? / B: Ditulis oleh penulis terkenal.","Pasif."],
  ["A: 遅れたのはなぜですか。／B: 電車が遅れたので遅れました。","A: Kenapa terlambat? / B: Karena kereta terlambat.","ので."],
  ["A: 箸の使い方を教えてください。／B: こう持つのがいいです。","A: Tolong ajarkan cara memakai sumpit. / B: Lebih baik memegang begini.","使い方."],
  ["A: ニュースによると明日は雪です。／B: 雪が降るそうですね。","A: Menurut berita, besok salju. / B: Kabarnya salju turun.","そうです."],
  ["A: 宿題をしなさい。／B: はい、今します。","A: Kerjakan PR. / B: Ya, sekarang.","なさい."],
  ["A: 明日来なくてもいいですか。／B: はい、来なくてもいいです。","A: Besok tidak perlu datang? / B: Ya, tidak perlu.","～なくてもいいです."],
  ["A: 毎日練習するとどうなりますか。／B: 話せるようになります。","A: Jika berlatih setiap hari, apa terjadi? / B: Menjadi bisa berbicara.","ように／ようになる."],
  ["A: なぜ日本語を勉強しますか。／B: 日本へ行くために勉強します。","A: Kenapa belajar Jepang? / B: Untuk pergi ke Jepang.","ために."],
  ["A: 天気はどうなっていますか。／B: 雨が降ってきました。","A: Bagaimana cuaca? / B: Hujan mulai turun.","～てくる."],
  ["A: お菓子を作る時間はありますか。／B: 三時間くらいあります。","A: Ada waktu membuat kue? / B: Ada sekitar tiga jam.","間／間に."],
  ["A: この町は京都より静かですか。／B: はい、かなり静かです。","A: Kota ini lebih tenang daripada Kyoto? / B: Ya, cukup tenang.","程度比較."],
  ["A: 明るいうちに帰りますか。／B: はい、帰ったとたんに雨が降りました。","A: Pulang sebelum gelap? / B: Begitu pulang, hujan turun.","うちに／たとたん."],
  ["A: 田中さんは来ましたか。／B: 来ているようです。","A: Pak Tanaka sudah datang? / B: Tampaknya sudah datang.","ようです／らしいです."],
  ["A: 日本語を学ぶのは難しいですか。／B: 少し難しいですが、続けることが大切です。","A: Belajar bahasa Jepang sulit? / B: Agak sulit, tetapi yang penting adalah terus belajar.","Nominalisasi."],
  ["A: 東京へ行くなら、どこに泊まりますか。／B: 安ければ、ホテルに泊まります。","A: Kalau ke Tokyo, menginap di mana? / B: Kalau harganya murah, saya akan menginap di hotel.","なら／ば."],
  ["A: 今、何をしているところですか。／B: 出かけるところです。","A: Sedang tahap apa sekarang? / B: Baru akan pergi.","ところ／ばかり."],
  ["A: 試験はいつですか。／B: 明日のはずですが、もう一度確認します。","A: Ujian kapan? / B: Seharusnya besok, tetapi saya akan memastikannya sekali lagi.","はず menyatakan perkiraan yang dianggap kuat."]
];

const kaiwaExtendedCatalog = [
  ["A: はじめまして。わたしは田中です。／B: はじめまして。サントスです。／A: サントスさんは学生ですか。／B: いいえ、会社員です。／A: ミラーさんも会社員ですか。／B: はい、そうです。","A: Hajimemashite. Watashi wa Tanaka desu.／B: Hajimemashite. Santosu desu.／A: Santosu-san wa gakusei desu ka.／B: Iie, kaishain desu.／A: Miraa-san mo kaishain desu ka.／B: Hai, sou desu.","A: Senang berkenalan. Saya Tanaka.／B: Senang berkenalan. Saya Santos.／A: Apakah Santos mahasiswa?／B: Bukan, saya karyawan.／A: Apakah Miller juga karyawan?／B: Ya, benar."],
  ["A: これは何ですか。／B: 日本語の辞書です。／A: それはだれの辞書ですか。／B: わたしのです。／A: あの本もあなたのですか。／B: いいえ、田中さんのです。","A: Kore wa nan desu ka.／B: Nihongo no jisho desu.／A: Sore wa dare no jisho desu ka.／B: Watashi no desu.／A: Ano hon mo anata no desu ka.／B: Iie, Tanaka-san no desu.","A: Ini apa?／B: Kamus bahasa Jepang.／A: Itu kamus siapa?／B: Milik saya.／A: Apakah buku itu juga milik Anda?／B: Bukan, itu milik Tanaka."],
  ["A: 受付はどこですか。／B: あそこです。／A: エレベーターはどちらですか。／B: こちらです。／A: 食堂は何階ですか。／B: 二階です。","A: Uketsuke wa doko desu ka.／B: Asoko desu.／A: Erebeetaa wa dochira desu ka.／B: Kochira desu.／A: Shokudou wa nan-gai desu ka.／B: Ni-kai desu.","A: Resepsionis ada di mana?／B: Di sana.／A: Lift ada di sebelah mana?／B: Sebelah sini.／A: Kantin ada di lantai berapa?／B: Lantai dua."],
  ["A: 毎朝何時に起きますか。／B: 六時に起きます。／A: 仕事は何時からですか。／B: 九時からです。／A: 何時まで働きますか。／B: 五時まで働きます。","A: Maiasa nan-ji ni okimasu ka.／B: Roku-ji ni okimasu.／A: Shigoto wa nan-ji kara desu ka.／B: Ku-ji kara desu.／A: Nan-ji made hatarakimasu ka.／B: Go-ji made hatarakimasu.","A: Setiap pagi bangun pukul berapa?／B: Bangun pukul enam.／A: Kerja mulai pukul berapa?／B: Mulai pukul sembilan.／A: Bekerja sampai pukul berapa?／B: Bekerja sampai pukul lima."],
  ["A: 日曜日にどこへ行きますか。／B: 京都へ行きます。／A: だれと行きますか。／B: 友達と行きます。／A: 何で行きますか。／B: 電車で行きます。","A: Nichiyoubi ni doko e ikimasu ka.／B: Kyoto e ikimasu.／A: Dare to ikimasu ka.／B: Tomodachi to ikimasu.／A: Nani de ikimasu ka.／B: Densha de ikimasu.","A: Hari Minggu pergi ke mana?／B: Pergi ke Kyoto.／A: Pergi dengan siapa?／B: Dengan teman.／A: Pergi naik apa?／B: Naik kereta."],
  ["A: 朝ご飯に何を食べますか。／B: パンを食べます。／A: 飲み物は何ですか。／B: コーヒーを飲みます。／A: 毎日新聞を読みますか。／B: はい、毎朝読みます。","A: Asagohan ni nani o tabemasu ka.／B: Pan o tabemasu.／A: Nomimono wa nan desu ka.／B: Koohii o nomimasu.／A: Mainichi shinbun o yomimasu ka.／B: Hai, maiasa yomimasu.","A: Sarapan makan apa?／B: Makan roti.／A: Minumnya apa?／B: Minum kopi.／A: Apakah membaca koran setiap hari?／B: Ya, membaca setiap pagi."],
  ["A: 会社へ何で行きますか。／B: 電車で行きます。／A: 手紙は何語で書きますか。／B: 日本語で書きます。／A: はしでご飯を食べますか。／B: はい、はしで食べます。","A: Kaisha e nani de ikimasu ka.／B: Densha de ikimasu.／A: Tegami wa nanigo de kakimasu ka.／B: Nihongo de kakimasu.／A: Hashi de gohan o tabemasu ka.／B: Hai, hashi de tabemasu.","A: Pergi ke kantor naik apa?／B: Naik kereta.／A: Menulis surat dalam bahasa apa?／B: Dalam bahasa Jepang.／A: Apakah makan nasi dengan sumpit?／B: Ya, makan dengan sumpit."],
  ["A: 部屋に何がありますか。／B: 机とテレビがあります。／A: 猫もいますか。／B: はい、ベッドの下にいます。／A: 犬はどこにいますか。／B: 庭にいます。","A: Heya ni nani ga arimasu ka.／B: Tsukue to terebi ga arimasu.／A: Neko mo imasu ka.／B: Hai, beddo no shita ni imasu.／A: Inu wa doko ni imasu ka.／B: Niwa ni imasu.","A: Ada apa di kamar?／B: Ada meja dan televisi.／A: Ada kucing juga?／B: Ya, ada di bawah tempat tidur.／A: Anjing ada di mana?／B: Ada di halaman."],
  ["A: だれがパーティーに来ますか。／B: 山田さんが来ます。／A: 山田さんは何が好きですか。／B: 音楽が好きです。／A: スポーツも好きですか。／B: はい、サッカーも好きです。","A: Dare ga paatii ni kimasu ka.／B: Yamada-san ga kimasu.／A: Yamada-san wa nani ga suki desu ka.／B: Ongaku ga suki desu.／A: Supootsu mo suki desu ka.／B: Hai, sakkaa mo suki desu.","A: Siapa yang datang ke pesta?／B: Yamada yang datang.／A: Yamada suka apa?／B: Suka musik.／A: Suka olahraga juga?／B: Ya, suka sepak bola juga."],
  ["A: 駅の近くに何がありますか。／B: 銀行があります。／A: 郵便局もありますか。／B: はい、銀行の隣にあります。／A: 公園にはだれがいますか。／B: 子どもがいます。","A: Eki no chikaku ni nani ga arimasu ka.／B: Ginkou ga arimasu.／A: Yuubinkyoku mo arimasu ka.／B: Hai, ginkou no tonari ni arimasu.／A: Kouen ni wa dare ga imasu ka.／B: Kodomo ga imasu.","A: Ada apa di dekat stasiun?／B: Ada bank.／A: Ada kantor pos juga?／B: Ya, ada di sebelah bank.／A: Siapa yang ada di taman?／B: Ada anak-anak."],
  ["A: りんごをいくつ買いますか。／B: 六つ買います。／A: 切手は何枚いりますか。／B: 三枚ください。／A: 家族は何人ですか。／B: 四人です。","A: Ringo o ikutsu kaimasu ka.／B: Muttsu kaimasu.／A: Kitte wa nan-mai irimasu ka.／B: San-mai kudasai.／A: Kazoku wa nan-nin desu ka.／B: Yo-nin desu.","A: Membeli berapa apel?／B: Membeli enam.／A: Perlu berapa perangko?／B: Tolong tiga lembar.／A: Keluarga ada berapa orang?／B: Empat orang."],
  ["A: 日本とインドネシアはどちらが大きいですか。／B: インドネシアのほうが大きいです。／A: 一年でどの季節がいちばん好きですか。／B: 春がいちばん好きです。／A: 夏は春より暑いですか。／B: はい、夏のほうが暑いです。","A: Nihon to Indoneshia wa dochira ga ookii desu ka.／B: Indoneshia no hou ga ookii desu.／A: Ichinen de dono kisetsu ga ichiban suki desu ka.／B: Haru ga ichiban suki desu.／A: Natsu wa haru yori atsui desu ka.／B: Hai, natsu no hou ga atsui desu.","A: Mana yang lebih besar, Jepang atau Indonesia?／B: Indonesia lebih besar.／A: Dalam setahun, musim apa yang paling kamu suka?／B: Saya paling suka musim semi.／A: Apakah musim panas lebih panas daripada musim semi?／B: Ya, musim panas lebih panas."],
  ["A: 休みの日に何をしたいですか。／B: 海へ行きたいです。／A: 何を食べたいですか。／B: 魚を食べたいです。／A: 新しいカメラがほしいですか。／B: はい、ほしいです。","A: Yasumi no hi ni nani o shitai desu ka.／B: Umi e ikitai desu.／A: Nani o tabetai desu ka.／B: Sakana o tabetai desu.／A: Atarashii kamera ga hoshii desu ka.／B: Hai, hoshii desu.","A: Saat libur ingin melakukan apa?／B: Ingin pergi ke laut.／A: Ingin makan apa?／B: Ingin makan ikan.／A: Apakah ingin kamera baru?／B: Ya, saya menginginkannya."],
  ["A: ここで写真を撮ってもいいですか。／B: はい、撮ってもいいですよ。／A: 窓を閉めてもいいですか。／B: はい、閉めてください。／A: では、ドアも閉めますね。／B: はい、お願いします。","A: Koko de shashin o totte mo ii desu ka.／B: Hai, totte mo ii desu yo.／A: Mado o shimete mo ii desu ka.／B: Hai, shimete kudasai.／A: Dewa, doa mo shimemasu ne.／B: Hai, onegaishimasu.","A: Bolehkah mengambil foto di sini?／B: Ya, boleh.／A: Bolehkah saya menutup jendela?／B: Ya, silakan tutup.／A: Kalau begitu, saya tutup pintunya juga, ya.／B: Ya, silakan."],
  ["A: 今、何をしていますか。／B: 日本語を勉強しています。／A: 毎日勉強していますか。／B: はい、毎晩勉強しています。／A: 東京に住んでいますか。／B: いいえ、大阪に住んでいます。","A: Ima, nani o shite imasu ka.／B: Nihongo o benkyou shite imasu.／A: Mainichi benkyou shite imasu ka.／B: Hai, maiban benkyou shite imasu.／A: Tokyo ni sunde imasu ka.／B: Iie, Osaka ni sunde imasu.","A: Sekarang sedang apa?／B: Sedang belajar bahasa Jepang.／A: Belajar setiap hari?／B: Ya, belajar setiap malam.／A: Tinggal di Tokyo?／B: Tidak, saya tinggal di Osaka."],
  ["A: この町はどんな町ですか。／B: にぎやかで便利な町です。／A: 冬は寒いですか。／B: はい、とても寒いです。／A: 町の人は親切ですか。／B: はい、親切です。","A: Kono machi wa donna machi desu ka.／B: Nigiyaka de benri na machi desu.／A: Fuyu wa samui desu ka.／B: Hai, totemo samui desu.／A: Machi no hito wa shinsetsu desu ka.／B: Hai, shinsetsu desu.","A: Kota ini seperti apa?／B: Kota yang ramai dan praktis.／A: Apakah musim dinginnya dingin?／B: Ya, sangat dingin.／A: Apakah penduduknya ramah?／B: Ya, ramah."],
  ["A: 土曜日、何をしに行きますか。／B: 本を買いに行きます。／A: どこへ買いに行きますか。／B: 駅前のデパートへ行きます。／A: わたしも映画を見に行きたいです。／B: では、一緒に行きましょう。","A: Doyoubi, nani o shi ni ikimasu ka.／B: Hon o kai ni ikimasu.／A: Doko e kai ni ikimasu ka.／B: Ekimae no depaato e ikimasu.／A: Watashi mo eiga o mi ni ikitai desu.／B: Dewa, issho ni ikimashou.","A: Sabtu pergi untuk melakukan apa?／B: Pergi membeli buku.／A: Pergi membeli ke mana?／B: Pergi ke department store di depan stasiun.／A: Saya juga ingin pergi menonton film.／B: Kalau begitu, mari pergi bersama."],
  ["A: 日本語を話すことができますか。／B: はい、少しできます。／A: ひらがなも読むことができますか。／B: はい、読めます。／A: 漢字を書くことはできますか。／B: まだあまりできません。","A: Nihongo o hanasu koto ga dekimasu ka.／B: Hai, sukoshi dekimasu.／A: Hiragana mo yomu koto ga dekimasu ka.／B: Hai, yomemasu.／A: Kanji o kaku koto wa dekimasu ka.／B: Mada amari dekimasen.","A: Bisakah berbicara bahasa Jepang?／B: Ya, sedikit bisa.／A: Bisa membaca hiragana juga?／B: Ya, bisa membaca.／A: Bisakah menulis kanji?／B: Belum begitu bisa."],
  ["A: 日本へ行ったことがありますか。／B: はい、京都へ行ったことがあります。／A: お寺を見ましたか。／B: はい、たくさん見ました。／A: 日本料理を食べたことがありますか。／B: いいえ、まだありません。","A: Nihon e itta koto ga arimasu ka.／B: Hai, Kyoto e itta koto ga arimasu.／A: Otera o mimashita ka.／B: Hai, takusan mimashita.／A: Nihon-ryouri o tabeta koto ga arimasu ka.／B: Iie, mada arimasen.","A: Pernah pergi ke Jepang?／B: Ya, pernah pergi ke Kyoto.／A: Apakah melihat kuil?／B: Ya, melihat banyak.／A: Pernah makan masakan Jepang?／B: Belum pernah."],
  ["A: 明日のパーティーに行きますか。／B: たぶん行きません。疲れたからです。／A: 今日は忙しかったですか。／B: はい、仕事が多かったです。／A: じゃあ、家で休みますか。／B: はい、早く寝ようと思います。","A: Ashita no paatii ni ikimasu ka.／B: Tabun ikimasen. Tsukareta kara desu.／A: Kyou wa isogashikatta desu ka.／B: Hai, shigoto ga ookatta desu.／A: Jaa, ie de yasumimasu ka.／B: Hai, hayaku neyou to omoimasu.","A: Apakah pergi ke pesta besok?／B: Mungkin tidak. Karena saya lelah.／A: Apakah hari ini sibuk?／B: Ya, pekerjaan banyak.／A: Kalau begitu, beristirahat di rumah?／B: Ya, saya pikir akan tidur lebih awal."],
  ["A: 明日は雨でしょうか。／B: 雨だと思います。／A: どうしてそう思いますか。／B: 空が暗いですから。／A: 田中さんも雨だと言いましたか。／B: はい、そう言っていました。","A: Ashita wa ame deshou ka.／B: Ame da to omoimasu.／A: Doushite sou omoimasu ka.／B: Sora ga kurai desu kara.／A: Tanaka-san mo ame da to iimashita ka.／B: Hai, sou itte imashita.","A: Apakah besok akan hujan?／B: Saya pikir hujan.／A: Mengapa berpikir begitu?／B: Karena langit gelap.／A: Apakah Tanaka juga mengatakan akan hujan?／B: Ya, dia berkata begitu."],
  ["A: ここで電話をしてもいいですか。／B: すみません、ここでは電話をしてはいけません。／A: では、どこで電話できますか。／B: あちらのロビーでできます。／A: わかりました。あちらで電話します。／B: ありがとうございます。","A: Koko de denwa o shite mo ii desu ka.／B: Sumimasen, koko de wa denwa o shite wa ikemasen.／A: Dewa, doko de denwa dekimasu ka.／B: Achira no robii de dekimasu.／A: Wakarimashita. Achira de denwa shimasu.／B: Arigatou gozaimasu.","A: Bolehkah menelepon di sini?／B: Maaf, di sini tidak boleh menelepon.／A: Kalau begitu, di mana saya bisa menelepon?／B: Bisa di lobi sebelah sana.／A: Baik, saya akan menelepon di sana.／B: Terima kasih."],
  ["A: お金がなければ、どうしますか。／B: アルバイトをします。／A: 時間があれば何をしますか。／B: 日本語を勉強します。／A: 雨が降ると、道が混みますか。／B: はい、道が混みます。","A: Okane ga nakereba, dou shimasu ka.／B: Arubaito o shimasu.／A: Jikan ga areba nani o shimasu ka.／B: Nihongo o benkyou shimasu.／A: Ame ga furu to, michi ga komimasu ka.／B: Hai, michi ga komimasu.","A: Kalau tidak punya uang, apa yang dilakukan?／B: Saya bekerja paruh waktu.／A: Kalau ada waktu, melakukan apa?／B: Belajar bahasa Jepang.／A: Kalau hujan, apakah jalanan menjadi macet?／B: Ya, jalanan menjadi macet."],
  ["A: この本を貸してあげましょうか。／B: ありがとうございます。ぜひお願いします。／A: 読み終わったら返してください。／B: はい、来週返します。／A: わからない言葉があったら聞いてください。／B: 助かります。","A: Kono hon o kashite agemashou ka.／B: Arigatou gozaimasu. Zehi onegaishimasu.／A: Yomi owattara kaeshite kudasai.／B: Hai, raishuu kaeshimasu.／A: Wakaranai kotoba ga attara kiite kudasai.／B: Tasukarimasu.","A: Mau saya pinjamkan buku ini?／B: Terima kasih. Saya sangat terbantu.／A: Tolong kembalikan setelah selesai membaca.／B: Baik, saya kembalikan minggu depan.／A: Kalau ada kata yang tidak dimengerti, tanyakan saja.／B: Terima kasih banyak."],
  ["A: 出かける前に何をしますか。／B: ご飯を食べてから出かけます。／A: 宿題はもうしましたか。／B: はい、さっき終わりました。／A: 早く終わってよかったですね。／B: これから友達に会います。","A: Dekakeru mae ni nani o shimasu ka.／B: Gohan o tabete kara dekakemasu.／A: Shukudai wa mou shimashita ka.／B: Hai, sakki owarimashita.／A: Hayaku owatte yokatta desu ne.／B: Kore kara tomodachi ni aimasu.","A: Sebelum pergi, melakukan apa?／B: Saya makan dulu lalu pergi.／A: Apakah PR sudah dikerjakan?／B: Ya, baru saja selesai.／A: Bagus kalau sudah selesai cepat.／B: Setelah ini saya bertemu teman."],
  ["A: 荷物が多いですね。持ちましょうか。／B: ありがとうございます。お願いします。／A: この箱はどこに置きますか。／B: あの部屋に置いてください。／A: ほかの荷物も運びましょうか。／B: はい、お願いします。助かります。","A: Nimotsu ga ooi desu ne. Mochimashou ka.／B: Arigatou gozaimasu. Onegaishimasu.／A: Kono hako wa doko ni okimasu ka.／B: Ano heya ni oite kudasai.／A: Hoka no nimotsu mo hakobimashou ka.／B: Hai, onegaishimasu. Tasukarimasu.","A: Barangnya banyak. Saya bawakan, ya?／B: Terima kasih. Tolong, ya.／A: Kotak ini ditaruh di mana?／B: Tolong taruh di kamar itu.／A: Barang yang lain juga saya bawakan?／B: Ya, tolong. Saya sangat terbantu."],
  ["A: 店はもう開いていますか。／B: はい、九時から開いています。／A: 田中さんはここに住んでいますか。／B: いいえ、東京に住んでいます。／A: 日本に来てどのくらいですか。／B: 二年になります。","A: Mise wa mou aite imasu ka.／B: Hai, ku-ji kara aite imasu.／A: Tanaka-san wa koko ni sunde imasu ka.／B: Iie, Tokyo ni sunde imasu.／A: Nihon ni kite dono kurai desu ka.／B: Ni-nen ni narimasu.","A: Apakah toko sudah buka?／B: Ya, buka sejak pukul sembilan.／A: Apakah Tanaka tinggal di sini?／B: Tidak, dia tinggal di Tokyo.／A: Sudah berapa lama di Jepang?／B: Sudah dua tahun."],
  ["A: 明日の天気はどうでしょうか。／B: 晴れるでしょう。／A: 午後も晴れますか。／B: 雨が降るかもしれません。／A: 傘を持って行きますか。／B: はい、持って行きます。","A: Ashita no tenki wa dou deshou ka.／B: Hareru deshou.／A: Gogo mo haremasu ka.／B: Ame ga furu kamoshiremasen.／A: Kasa o motte ikimasu ka.／B: Hai, motte ikimasu.","A: Bagaimana cuaca besok?／B: Mungkin cerah.／A: Apakah sore juga cerah?／B: Mungkin akan turun hujan.／A: Apakah membawa payung?／B: Ya, saya bawa."],
  ["A: 休みの日は何をしますか。／B: 掃除したり、買い物したりします。／A: 先週は何をしましたか。／B: 映画を見たり、友達に会ったりしました。／A: 家では料理もしますか。／B: はい、ときどき作ります。","A: Yasumi no hi wa nani o shimasu ka.／B: Souji shitari, kaimono shitari shimasu.／A: Senshuu wa nani o shimashita ka.／B: Eiga o mitari, tomodachi ni attari shimashita.／A: Ie de wa ryouri mo shimasu ka.／B: Hai, tokidoki tsukurimasu.","A: Saat libur biasanya melakukan apa?／B: Bersih-bersih dan berbelanja, misalnya.／A: Minggu lalu melakukan apa?／B: Menonton film dan bertemu teman.／A: Apakah juga memasak di rumah?／B: Ya, kadang-kadang."],
  ["A: 明日、雨が降ったらどうしますか。／B: 家で本を読みます。／A: 晴れたら出かけますか。／B: はい、公園へ行きます。／A: 時間があったら一緒に行きませんか。／B: いいですね。行きましょう。","A: Ashita, ame ga futtara dou shimasu ka.／B: Ie de hon o yomimasu.／A: Haretara dekakemasu ka.／B: Hai, kouen e ikimasu.／A: Jikan ga attara issho ni ikimasen ka.／B: Ii desu ne. Ikimashou.","A: Kalau besok hujan, apa yang dilakukan?／B: Membaca buku di rumah.／A: Kalau cerah, pergi keluar?／B: Ya, pergi ke taman.／A: Kalau ada waktu, mau pergi bersama?／B: Ide bagus. Mari pergi."],
  ["A: 電車はもう来ましたか。／B: まだです。少し遅れるかもしれません。／A: バスで行きましょうか。／B: そうしましょう。／A: 道も混むでしょうね。／B: 早く出たほうがいいですね。","A: Densha wa mou kimashita ka.／B: Mada desu. Sukoshi okureru kamoshiremasen.／A: Basu de ikimashou ka.／B: Sou shimashou.／A: Michi mo komu deshou ne.／B: Hayaku deta hou ga ii desu ne.","A: Apakah kereta sudah datang?／B: Belum. Mungkin agak terlambat.／A: Bagaimana kalau naik bus?／B: Ayo.／A: Jalanan mungkin macet juga.／B: Sebaiknya berangkat lebih awal."],
  ["A: 風邪をひいたそうですね。大丈夫ですか。／B: 少し熱があります。／A: 病院へ行ったほうがいいですよ。／B: はい、午後行きます。／A: 薬を飲んで、ゆっくり休んでください。／B: ありがとうございます。","A: Kaze o hiita sou desu ne. Daijoubu desu ka.／B: Sukoshi netsu ga arimasu.／A: Byouin e itta hou ga ii desu yo.／B: Hai, gogo ikimasu.／A: Kusuri o nonde, yukkuri yasunde kudasai.／B: Arigatou gozaimasu.","A: Katanya kamu masuk angin. Apa tidak apa-apa?／B: Saya sedikit demam.／A: Sebaiknya pergi ke rumah sakit.／B: Ya, saya pergi siang nanti.／A: Minum obat dan istirahatlah.／B: Terima kasih."],
  ["A: 来年の予定は決まりましたか。／B: 日本へ留学するつもりです。／A: いつ出発する予定ですか。／B: 四月に出発する予定です。／A: 日本で何を勉強しますか。／B: 日本語と文化を勉強します。","A: Rainen no yotei wa kimarimashita ka.／B: Nihon e ryuugaku suru tsumori desu.／A: Itsu shuppatsu suru yotei desu ka.／B: Shigatsu ni shuppatsu suru yotei desu.／A: Nihon de nani o benkyou shimasu ka.／B: Nihongo to bunka o benkyou shimasu.","A: Apakah rencana tahun depan sudah diputuskan?／B: Saya berniat belajar di Jepang.／A: Rencananya berangkat kapan?／B: Rencananya berangkat bulan April.／A: Akan belajar apa di Jepang?／B: Saya akan belajar bahasa dan budaya Jepang."],
  ["A: この建物はいつ建てられましたか。／B: 百年前に建てられました。／A: だれが設計しましたか。／B: 有名な建築家に設計されました。／A: 今も使われていますか。／B: はい、博物館として使われています。","A: Kono tatemono wa itsu tateraremashita ka.／B: Hyaku-nen mae ni tateraremashita.／A: Dare ga sekkei shimashita ka.／B: Yuumei na kenchikuka ni sekkei saremashita.／A: Ima mo tsukawarete imasu ka.／B: Hai, hakubutsukan to shite tsukawarete imasu.","A: Kapan bangunan ini dibangun?／B: Dibangun seratus tahun lalu.／A: Siapa yang merancangnya?／B: Dirancang oleh arsitek terkenal.／A: Apakah masih digunakan?／B: Ya, digunakan sebagai museum."],
  ["A: どうして早く帰るんですか。／B: 明日試験があるので、勉強します。／A: 何の試験ですか。／B: 日本語の試験です。／A: それは大変ですね。／B: はい、今晩よく勉強します。","A: Doushite hayaku kaerun desu ka.／B: Ashita shiken ga aru node, benkyou shimasu.／A: Nan no shiken desu ka.／B: Nihongo no shiken desu.／A: Sore wa taihen desu ne.／B: Hai, konban yoku benkyou shimasu.","A: Mengapa pulang lebih awal?／B: Karena besok ada ujian, saya akan belajar.／A: Ujian apa?／B: Ujian bahasa Jepang.／A: Wah, semoga lancar.／B: Ya, malam ini saya akan belajar dengan baik."],
  ["A: この漢字の読み方がわかりません。／B: これは「やま」と読みます。／A: ありがとうございます。書き方も教えてください。／B: こう書きます。／A: なるほど、わかりました。／B: 練習すると上手になりますよ。","A: Kono kanji no yomikata ga wakarimasen.／B: Kore wa “yama” to yomimasu.／A: Arigatou gozaimasu. Kakikata mo oshiete kudasai.／B: Kou kakimasu.／A: Naruhodo, wakarimashita.／B: Renshuu suru to jouzu ni narimasu yo.","A: Saya tidak tahu cara membaca kanji ini.／B: Ini dibaca “yama”.／A: Terima kasih. Tolong ajarkan cara menulisnya juga.／B: Ditulis seperti ini.／A: Oh, saya mengerti.／B: Kalau berlatih, nanti akan mahir."],
  ["A: 新しいレストランへ行きましたか。／B: いいえ、まだです。料理がおいしそうですね。／A: 友達によると、店員さんも親切だそうです。／B: そうですか。／A: 今度、一緒に行きませんか。／B: いいですね。行きましょう。","A: Atarashii resutoran e ikimashita ka.／B: Iie, mada desu. Ryouri ga oishisou desu ne.／A: Tomodachi ni yoru to, tenin-san mo shinsetsu da sou desu.／B: Sou desu ka.／A: Kondo, issho ni ikimasen ka.／B: Ii desu ne. Ikimashou.","A: Apakah kamu sudah pergi ke restoran baru?／B: Belum. Makanannya kelihatannya enak, ya.／A: Kata teman saya, pelayannya juga ramah.／B: Oh, begitu.／A: Mau pergi bersama lain kali?／B: Boleh. Ayo pergi."],
  ["A: 先生は何と言いましたか。／B: 明日までに宿題をしなさいと言いました。／A: 今日は何をしますか。／B: まず宿題をします。／A: 終わったら休んでもいいですか。／B: はい、でも夜遅くまで起きていてはいけません。","A: Sensei wa nan to iimashita ka.／B: Ashita made ni shukudai o shinasai to iimashita.／A: Kyou wa nani o shimasu ka.／B: Mazu shukudai o shimasu.／A: Owattara yasunde mo ii desu ka.／B: Hai, demo yoru osoku made okite ite wa ikemasen.","A: Apa kata guru?／B: Guru menyuruh mengerjakan PR sebelum besok.／A: Hari ini mau melakukan apa?／B: Pertama, mengerjakan PR.／A: Kalau selesai, boleh beristirahat?／B: Ya, tetapi jangan begadang."],
  ["A: 明日は学校へ行かなければなりませんか。／B: いいえ、来なくてもいいです。／A: レポートは出さなくてもいいですか。／B: いいえ、金曜日までに出さなくてはいけません。／A: わかりました。今日書きます。／B: 私も今日書きます。","A: Ashita wa gakkou e ikanakereba narimasen ka.／B: Iie, konakute mo ii desu.／A: Repooto wa dasanakute mo ii desu ka.／B: Iie, kinyoubi made ni dasanakute wa ikemasen.／A: Wakarimashita. Kyou kakimasu.／B: Watashi mo kyou kakimasu.","A: Apakah besok harus pergi ke sekolah?／B: Tidak, tidak perlu datang.／A: Apakah laporan tidak perlu dikumpulkan?／B: Tidak, harus dikumpulkan sebelum Jumat.／A: Mengerti. Saya tulis hari ini.／B: Saya juga menulisnya hari ini."],
  ["A: 最近、漢字が読めるようになりましたか。／B: はい、少し読めるようになりました。／A: 毎日練習していますか。／B: 毎晩読むようにしています。／A: すごいですね。／B: ありがとうございます。続けます。","A: Saikin, kanji ga yomeru you ni narimashita ka.／B: Hai, sukoshi yomeru you ni narimashita.／A: Mainichi renshuu shite imasu ka.／B: Maiban yomu you ni shite imasu.／A: Sugoi desu ne.／B: Arigatou gozaimasu. Tsuzukemasu.","A: Akhir-akhir ini sudah bisa membaca kanji?／B: Ya, sekarang sedikit bisa.／A: Apakah berlatih setiap hari?／B: Saya membiasakan diri membaca setiap malam.／A: Hebat.／B: Terima kasih. Saya akan terus berlatih."],
  ["A: どうして毎朝走るんですか。／B: 健康のために走っています。／A: マラソンに出るためですか。／B: はい、来月大会があります。／A: 一週間に何回練習していますか。／B: 五回練習しています。","A: Doushite maiasa hashirun desu ka.／B: Kenkou no tame ni hashitte imasu.／A: Marason ni deru tame desu ka.／B: Hai, raigetsu taikai ga arimasu.／A: Isshuukan ni nan-kai renshuu shite imasu ka.／B: Go-kai renshuu shite imasu.","A: Mengapa berlari setiap pagi?／B: Saya berlari demi kesehatan.／A: Apakah untuk mengikuti maraton?／B: Ya, bulan depan ada perlombaan.／A: Berapa kali berlatih dalam seminggu?／B: Saya berlatih lima kali."],
  ["A: 最近、日本語が上手になりましたね。／B: ありがとうございます。少し話せるようになってきました。／A: これから何を勉強しますか。／B: 漢字を勉強していきます。／A: がんばってください。／B: はい、続けます。","A: Saikin, Nihongo ga jouzu ni narimashita ne.／B: Arigatou gozaimasu. Sukoshi hanaseru you ni natte kimashita.／A: Kore kara nani o benkyou shimasu ka.／B: Kanji o benkyou shite ikimasu.／A: Ganbatte kudasai.／B: Hai, tsuzukemasu.","A: Akhir-akhir ini bahasa Jepangmu semakin bagus.／B: Terima kasih. Saya mulai bisa berbicara sedikit.／A: Selanjutnya mau belajar apa?／B: Saya akan terus belajar kanji.／A: Semangat, ya.／B: Ya, saya akan lanjut."],
  ["A: 留守の間、猫の世話をしてもらえますか。／B: はい、いいですよ。／A: 旅行は一週間です。／B: その間、毎日えさをあげます。／A: ありがとうございます。／B: 帰ったら連絡してください。","A: Rusu no aida, neko no sewa o shite moraemasu ka.／B: Hai, ii desu yo.／A: Ryokou wa isshuukan desu.／B: Sono aida, mainichi esa o agemasu.／A: Arigatou gozaimasu.／B: Kaettara renraku shite kudasai.","A: Bisa tolong merawat kucing selama saya pergi?／B: Ya, tentu.／A: Perjalanannya satu minggu.／B: Selama itu saya akan memberinya makan setiap hari.／A: Terima kasih.／B: Hubungi saya setelah pulang."],
  ["A: 駅までどのくらいかかりますか。／B: 歩いて十分くらいです。／A: バスならどのくらいですか。／B: 五分ほどです。／A: 去年より交通が便利になりましたね。／B: そうですね。前ほど時間がかかりません。","A: Eki made dono kurai kakarimasu ka.／B: Aruite juppun kurai desu.／A: Basu nara dono kurai desu ka.／B: Go-fun hodo desu.／A: Kyonen yori koutsuu ga benri ni narimashita ne.／B: Sou desu ne. Mae hodo jikan ga kakarimasen.","A: Berapa lama ke stasiun?／B: Sekitar sepuluh menit berjalan kaki.／A: Kalau naik bus berapa lama?／B: Sekitar lima menit.／A: Transportasi lebih praktis daripada tahun lalu.／B: Betul. Tidak memakan waktu sebanyak dulu."],
  ["A: さっき何がありましたか。／B: ドアを開けたとたん、猫が出てきました。／A: びっくりしましたか。／B: はい、とても驚きました。／A: 猫はどこへ行きましたか。／B: 庭へ走って行きました。","A: Sakki nani ga arimashita ka.／B: Doa o aketa totan, neko ga dete kimashita.／A: Bikkuri shimashita ka.／B: Hai, totemo odorokimashita.／A: Neko wa doko e ikimashita ka.／B: Niwa e hashitte ikimashita.","A: Tadi terjadi apa?／B: Begitu pintu dibuka, kucing keluar.／A: Apakah kamu terkejut?／B: Ya, sangat terkejut.／A: Kucingnya pergi ke mana?／B: Berlari ke halaman."],
  ["A: 田中さんは今日来ますか。／B: 来るようです。／A: どうしてわかりますか。／B: さっき電話がありました。／A: 会議にも出るらしいですね。／B: はい、そう聞きました。","A: Tanaka-san wa kyou kimasu ka.／B: Kuru you desu.／A: Doushite wakarimasu ka.／B: Sakki denwa ga arimashita.／A: Kaigi ni mo deru rashii desu ne.／B: Hai, sou kikimashita.","A: Apakah Tanaka datang hari ini?／B: Sepertinya datang.／A: Dari mana kamu tahu?／B: Tadi ada telepon.／A: Kabarnya dia juga ikut rapat, ya?／B: Ya, saya dengar begitu."],
  ["A: 日本語を勉強するのは楽しいですか。／B: はい、新しい言葉を覚えるのが楽しいです。／A: 毎日勉強することは大切ですね。／B: そうですね。少しずつ続けています。／A: 話すのも好きですか。／B: はい、会話することも好きです。","A: Nihongo o benkyou suru no wa tanoshii desu ka.／B: Hai, atarashii kotoba o oboeru no ga tanoshii desu.／A: Mainichi benkyou suru koto wa taisetsu desu ne.／B: Sou desu ne. Sukoshi zutsu tsuzukete imasu.／A: Hanasu no mo suki desu ka.／B: Hai, kaiwa suru koto mo suki desu.","A: Apakah belajar bahasa Jepang menyenangkan?／B: Ya, menyenangkan mengingat kata-kata baru.／A: Belajar setiap hari itu penting, ya.／B: Betul. Saya terus belajar sedikit demi sedikit.／A: Apakah suka berbicara juga?／B: Ya, saya juga suka bercakap-cakap."],
  ["A: 東京へ行くなら、何で行きますか。／B: 新幹線が便利です。／A: 安い方法ならバスもありますよ。／B: 何時間かかりますか。／A: 六時間くらいです。／B: 時間があればバスにします。","A: Tokyo e iku nara, nani de ikimasu ka.／B: Shinkansen ga benri desu.／A: Yasui houhou nara basu mo arimasu yo.／B: Nan-jikan kakarimasu ka.／A: Roku-jikan kurai desu.／B: Jikan ga areba basu ni shimasu.","A: Kalau pergi ke Tokyo, naik apa?／B: Shinkansen praktis.／A: Kalau mencari cara murah, ada bus juga.／B: Berapa jam?／A: Sekitar enam jam.／B: Kalau ada waktu, saya naik bus."],
  ["A: 今、何をしているところですか。／B: 出かけるところです。／A: 昼ご飯は食べましたか。／B: はい、さっき食べたばかりです。／A: どこへ行きますか。／B: 駅で友達に会います。","A: Ima, nani o shite iru tokoro desu ka.／B: Dekakeru tokoro desu.／A: Hirugohan wa tabemashita ka.／B: Hai, sakki tabeta bakari desu.／A: Doko e ikimasu ka.／B: Eki de tomodachi ni aimasu.","A: Sedang melakukan apa sekarang?／B: Baru akan pergi.／A: Sudah makan siang?／B: Ya, baru saja makan.／A: Mau pergi ke mana?／B: Bertemu teman di stasiun."],
  ["A: 山田さんはもう帰りましたか。／B: はい、家にいるはずです。／A: どうしてそう思いますか。／B: 仕事は五時に終わるからです。／A: 明日の会議には来ますか。／B: 来るはずです。予定を聞きました。","A: Yamada-san wa mou kaerimashita ka.／B: Hai, ie ni iru hazu desu.／A: Doushite sou omoimasu ka.／B: Shigoto wa go-ji ni owaru kara desu.／A: Ashita no kaigi ni wa kimasu ka.／B: Kuru hazu desu. Yotei o kikimashita.","A: Apakah Yamada sudah pulang?／B: Ya, seharusnya sudah di rumah.／A: Mengapa berpikir begitu?／B: Karena pekerjaannya selesai pukul lima.／A: Apakah dia datang ke rapat besok?／B: Seharusnya datang. Saya sudah menanyakan rencananya."]
];

const navItems = [
  ["dashboard","⌂","Dashboard"],
  ["lessons","▤","Minna no Nihongo I"],
  ["lessons-ii","▥","Minna no Nihongo II"],
  ["grammar","文","Bunpou"],
  ["vocabulary","語","Kosakata"],
  ["conjugation","動","Konjugasi Kata Kerja"],
  ["kanji","漢","Kanji"],
  ["kana","あ","Hiragana & Katakana"],
  ["particles","助","Partikel"],
  ["exercise","✓","Latihan Soal"],
  ["quiz","?","Kuis"],
  ["progress","◷","Progress Belajar"],
  ["dictionary","検索","Kamus"],
  ["favorites","☆","Materi Tersimpan"],
  ["audit","▦","Audit Materi"]
];

const navGroups = [
  { title:"Ringkasan", icon:"⌂", pages:["dashboard","progress"] },
  { title:"Belajar", icon:"▤", pages:["lessons","lessons-ii","grammar","vocabulary","conjugation","kanji","kana","particles"] },
  { title:"Latihan", icon:"✓", pages:["exercise","quiz"] },
  { title:"Referensi", icon:"▦", pages:["dictionary","favorites","audit"] }
];

const vocabulary = [
  ["わたし","私","watashi","Saya","kata ganti","私は学生です。","Saya adalah siswa."],
  ["がくせい","学生","gakusei","Pelajar","kata benda","田中さんは学生です。","Tuan Tanaka adalah pelajar."],
  ["せんせい","先生","sensei","Guru","kata benda","先生は教室にいます。","Guru ada di kelas."],
  ["にほん","日本","Nihon","Jepang","kata benda","日本語を勉強します。","Saya belajar Bahasa Jepang."],
  ["たべる","食べる","taberu","Makan","kata kerja","朝ごはんを食べます。","Saya makan sarapan."],
  ["のむ","飲む","nomu","Minum","kata kerja","水を飲みます。","Saya minum air."],
  ["いく","行く","iku","Pergi","kata kerja","東京へ行きます。","Saya pergi ke Tokyo."],
  ["くる","来る","kuru","Datang","kata kerja","友達が来ます。","Teman datang."],
  ["かう","買う","kau","Membeli","kata kerja","本を買います。","Saya membeli buku."],
  ["みる","見る","miru","Melihat","kata kerja","映画を見ます。","Saya menonton film."],
  ["きく","聞く","kiku","Mendengar","kata kerja","音楽を聞きます。","Saya mendengarkan musik."],
  ["よむ","読む","yomu","Membaca","kata kerja","新聞を読みます。","Saya membaca koran."]
];

const kotobaSeeds = [
  // Indeks 0 = Bab 1; indeks 1 = Bab 2; indeks 2 = Bab 3.
  [["私","わたし","watashi","Saya","Kata ganti","私は学生です。","Saya adalah mahasiswa."],["先生","せんせい","sensei","Guru/dosen (sapaan atau gelar)","Kata benda","先生は教室にいます。","Guru ada di kelas."],["学生","がくせい","gakusei","Siswa/mahasiswa","Kata benda","田中さんは学生です。","Tanaka adalah mahasiswa."]],
  [["これ","これ","kore","Ini (benda dekat pembicara)","Kata tunjuk","これは私の本です。","Ini buku saya."],["それ","それ","sore","Itu (benda dekat lawan bicara)","Kata tunjuk","それは何ですか。","Itu apa?"],["あれ","あれ","are","Itu (benda jauh dari pembicara dan lawan bicara)","Kata tunjuk","あれは駅です。","Itu stasiun."]],
  [["ここ","ここ","koko","Di sini","Kata keterangan","ここは図書館です。","Di sini adalah perpustakaan."],["そこ","そこ","soko","Di situ","Kata keterangan","そこは入口です。","Di situ adalah pintu masuk."],["どこ","どこ","doko","Di mana","Kata tanya","駅はどこですか。","Stasiun ada di mana?"]],
  [["時","じ","ji","Jam","Kata benda","今、八時です。","Sekarang pukul delapan."],["分","ふん","fun","Menit","Kata benda","十分です。","Sepuluh menit."],["朝","あさ","asa","Pagi","Kata benda","朝ごはんを食べます。","Saya makan sarapan."]],
  [["行きます","いきます","ikimasu","Pergi","Kata kerja","東京へ行きます。","Saya pergi ke Tokyo."],["来ます","きます","kimasu","Datang","Kata kerja","友達が来ます。","Teman datang."],["帰ります","かえります","kaerimasu","Pulang","Kata kerja","家へ帰ります。","Saya pulang ke rumah."]],
  [["食べます","たべます","tabemasu","Makan","Kata kerja","パンを食べます。","Saya makan roti."],["飲みます","のみます","nomimasu","Minum","Kata kerja","水を飲みます。","Saya minum air."],["見る","みます","mimasu","Melihat","Kata kerja","映画を見ます。","Saya menonton film."]],
  [["切符","きっぷ","kippu","Tiket","Kata benda","切符を買います。","Saya membeli tiket."],["電車","でんしゃ","densha","Kereta listrik","Kata benda","電車で行きます。","Saya pergi dengan kereta."],["一緒に","いっしょに","isshoni","Bersama","Kata keterangan","友達と一緒に行きます。","Saya pergi bersama teman."]],
  [["おいしい","おいしい","oishii","Lezat","Kata sifat-i","この料理はおいしいです。","Masakan ini lezat."],["高い","たかい","takai","Mahai","Kata sifat-i","この時計は高いです。","Jam ini mahal."],["安い","やすい","yasui","Murah","Kata sifat-i","この本は安いです。","Buku ini murah."]],
  [["好き","すき","suki","Suka","Kata sifat-na","私は音楽が好きです。","Saya suka musik."],["きれい","きれい","kirei","Cantik/Bersih","Kata sifat-na","部屋がきれいです。","Kamar bersih."],["有名","ゆうめい","yuumei","Terkenal","Kata sifat-na","この店は有名です。","Toko ini terkenal."]],
  [["あります","あります","arimasu","Ada (benda)","Kata kerja","机に本があります。","Ada buku di atas meja."],["います","います","imasu","Ada (makhluk)","Kata kerja","部屋に猫がいます。","Ada kucing di kamar."],["庭","にわ","niwa","Halaman","Kata benda","庭に木があります。","Ada pohon di halaman."]],
  [["一人","ひとり","hitori","Satu orang","Kata benda","一人で行きます。","Saya pergi sendiri."],["二人","ふたり","futari","Dua orang","Kata benda","二人で食べます。","Kami makan berdua."],["枚","まい","mai","Lembar","Kata bantu bilangan","紙を三枚買います。","Saya membeli tiga lembar kertas."]],
  [["一番","いちばん","ichiban","Yang paling","Kata keterangan","富士山が一番高いです。","Gunung Fuji paling tinggi."],["より","より","yori","Lebih dari","Ungkapan","東京は大阪より大きいです。","Tokyo lebih besar daripada Osaka."],["どちら","どちら","dochira","Yang mana","Kata tanya","どちらが好きですか。","Yang mana yang Anda sukai?"]],
  [["欲しい","ほしい","hoshii","Ingin (memiliki)","Kata sifat-i","車が欲しいです。","Saya ingin mobil."],["食べたい","たべたい","tabetai","Ingin makan","Kata kerja","寿司を食べたいです。","Saya ingin makan sushi."],["飲みたい","のみたい","nomitai","Ingin minum","Kata kerja","お茶を飲みたいです。","Saya ingin minum teh."]],
  [["ください","ください","kudasai","Mohon","Ungkapan","これを見せてください。","Tolong tunjukkan ini."],["撮ります","とります","torimasu","Mengambil foto","Kata kerja","写真を撮ります。","Saya mengambil foto."],["貸します","かします","kashimasu","Meminjamkan","Kata kerja","本を貸します。","Saya meminjamkan buku."]],
  [["います","います","imasu","Sedang","Ungkapan","今、勉強しています。","Sekarang sedang belajar."],["待ちます","まちます","machimasu","Menunggu","Kata kerja","駅で友達を待ちます。","Saya menunggu teman di stasiun."],["住みます","すみます","sumimasu","Tinggal","Kata kerja","大阪に住んでいます。","Saya tinggal di Osaka."]],
  [["寒い","さむい","samui","Dingin","Kata sifat-i","今日は寒いです。","Hari ini dingin."],["静か","しずか","shizuka","Tenang","Kata sifat-na","この町は静かです。","Kota ini tenang."],["新しい","あたらしい","atarashii","Baru","Kata sifat-i","新しい時計です。","Ini jam baru."]],
  [["旅行","りょこう","ryokou","Perjalanan","Kata benda","旅行に行きます。","Saya pergi jalan-jalan."],["教えます","おしえます","oshiemasu","Mengajar","Kata kerja","日本語を教えます。","Saya mengajar Bahasa Jepang."],["教わります","おそわります","osowarimasu","Belajar dari","Kata kerja","先生に教わります。","Saya belajar dari guru."]],
  [["できます","できます","dekimasu","Dapat","Kata kerja","日本語ができます。","Saya bisa Bahasa Jepang."],["車","くるま","kuruma","Mobil","Kata benda","車を運転できます。","Saya bisa mengemudi mobil."],["運転します","うんてんします","unten shimasu","Mengemudi","Kata kerja","車を運転します。","Saya mengemudi mobil."]],
  [["経験","けいけん","keiken","Pengalaman","Kata benda","日本へ行ったことがあります。","Saya pernah pergi ke Jepang."],["一度","いちど","ichido","Sekali","Kata keterangan","一度行きました。","Saya pergi sekali."],["ありません","ありません","arimasen","Tidak ada","Kata kerja","経験がありません。","Saya tidak punya pengalaman."]],
  [["と思います","とおもいます","to omoimasu","Berpikir","Ungkapan","雨だと思います。","Saya pikir akan hujan."],["もし","もし","moshi","Jika","Ungkapan","もし分かりません。","Jika tidak tahu."],["から","から","kara","Karena","Ungkapan","忙しいから行きません。","Saya tidak pergi karena sibuk."]],
  [["と思います","とおもいます","to omoimasu","Merasa","Ungkapan","明日は休むと思います。","Saya rasa besok saya istirahat."],["と言います","といいます","to iimasu","Mengatakan","Ungkapan","田中さんと言います。","Namanya Tuan Tanaka."],["知らせます","しらせます","shirasemasu","Memberi tahu","Kata kerja","先生に知らせます。","Saya memberi tahu guru."]],
  [["ないで","ないで","naide","Tanpa melakukan","Ungkapan","靴を脱がないでください。","Tolong jangan melepas sepatu."],["なければ","なければ","nakereba","Harus","Ungkapan","出さなければなりません。","Harus mengumpulkannya."],["いけません","いけません","ikemasen","Tidak boleh","Ungkapan","ここで写真を撮ってはいけません。","Tidak boleh mengambil foto di sini."]],
  [["もし","もし","moshi","Jika","Kata keterangan","雨なら、行きません。","Jika hujan, saya tidak pergi."],["なら","なら","nara","Jika","Ungkapan","日本へ行くなら、早く行きます。","Jika pergi ke Jepang, pergilah lebih awal."],["ば","ば","ba","Jika","Ungkapan","安ければ買います。","Jika murah, saya beli."]],
  [["あげます","あげます","agemasu","Memberi","Kata kerja","友達に本をあげます。","Saya memberi buku kepada teman."],["もらいます","もらいます","moraimasu","Menerima","Kata kerja","先生にもらいます。","Saya menerimanya dari guru."],["くれます","くれます","kuremasu","Memberi kepada saya","Kata kerja","友達が本をくれます。","Teman memberi saya buku."]],
  [["てから","てから","te kara","Setelah","Ungkapan","勉強してから寝ます。","Saya tidur setelah belajar."],["しまいます","しまいます","shimaimasu","Sudah selesai","Ungkapan","宿題をしてしまいます。","Saya menyelesaikan PR."],["また","また","mata","Lagi","Kata keterangan","また会いましょう。","Mari bertemu lagi."]],
  [["てください","てください","te kudasai","Mohon lakukan","Ungkapan","窓を開けてください。","Tolong buka jendela."],["てもらいます","てもらいます","te moraimasu","Meminta dilakukan","Ungkapan","友達に直してもらいます。","Saya meminta teman memperbaikinya."],["てあげます","てあげます","te agemasu","Melakukan untuk","Ungkapan","荷物を持ってあげます。","Saya membawakan barang."]],
  [["形","かた","kata","Cara","Kata benda","使い方を教えます。","Saya mengajarkan cara menggunakan."],["そうです","そうです","sou desu","Kelihatannya","Ungkapan","おいしそうです。","Kelihatannya lezat."],["ようです","ようです","you desu","Sepertinya","Ungkapan","雨のようです。","Sepertinya hujan."]],
  [["たり","たり","tari","Melakukan beberapa hal","Ungkapan","読んだり、話したりします。","Saya membaca atau berbicara."],["時々","ときどき","tokidoki","Kadang-kadang","Kata keterangan","時々映画を見ます。","Kadang-kadang saya menonton film."],["よく","よく","yoku","Sering","Kata keterangan","よく散歩します。","Saya sering berjalan-jalan."]],
  [["たら","たら","tara","Jika","Ungkapan","暇だったら電話します。","Jika ada waktu, saya menelepon."],["もし","もし","moshi","Seandainya","Kata keterangan","もし雨が降ったら休みます。","Jika hujan, saya beristirahat."],["いいです","いいです","ii desu","Baik","Ungkapan","早く行ったらいいです。","Lebih baik pergi lebih awal."]],
  [["かもしれません","かもしれません","kamoshi remasen","Mungkin","Ungkapan","明日雨かもしれません。","Besok mungkin hujan."],["でしょう","でしょう","deshou","Mungkin/Kira","Ungkapan","彼は来るでしょう。","Dia mungkin akan datang."],["たぶん","たぶん","tabun","Kemungkinan besar","Kata keterangan","たぶん行きます。","Kemungkinan besar saya pergi."]],
  [["ほうがいいです","ほうがいいです","hou ga ii desu","Lebih baik","Ungkapan","薬を飲んだほうがいいです。","Lebih baik minum obat."],["ませんか","ませんか","masen ka","Tidak mau?","Ungkapan","一緒に行きませんか。","Mau pergi bersama?"],["しましょう","しましょう","shimashou","Mari","Ungkapan","休みましょう。","Mari istirahat."]],
  [["つもり","つもり","tsumori","Berencana","Ungkapan","留学するつもりです。","Saya berencana belajar di luar negeri."],["予定","よてい","yotei","Rencana","Kata benda","明日の予定は試験です。","Rencana besok adalah ujian."],["決めます","きめます","kimemasu","Memutuskan","Kata kerja","旅行に行くと決めました。","Saya memutuskan pergi perjalanan."]],
  [["られます","られます","raremasu","Pasif","Ungkapan","先生に褒められます。","Saya dipuji guru."],["作ります","つくります","tsukurimasu","Membuat","Kata kerja","料理を作ります。","Saya membuat masakan."],["書かれます","かかれます","kakaremasu","Ditulis","Ungkapan","この本は日本語で書かれます。","Buku ini ditulis dalam bahasa Jepang."]],
  [["ので","ので","node","Karena","Ungkapan","雨なので休みます。","Saya istirahat karena hujan."],["から","から","kara","Karena","Ungkapan","忙しいから行きません。","Saya tidak pergi karena sibuk."],["でも","でも","demo","Namun","Ungkapan","高いですが、買います。","Walaupun mahal, saya membelinya."]],
  [["方","かた","kata","Cara","Kata benda","この漢字の読み方を教えます。","Saya mengajarkan cara membaca kanji ini."],["使います","つかいます","tsukaimasu","Menggunakan","Kata kerja","辞書を使います。","Saya menggunakan kamus."],["練習します","れんしゅうします","renshuu shimasu","Berlatih","Kata kerja","毎日練習します。","Saya berlatih setiap hari."]],
  [["そうです","そうです","sou desu","Menurut kabar","Ungkapan","雨が降るそうです。","Kabarnya akan hujan."],["聞きます","ききます","kikimasu","Mendengar","Kata kerja","ニュースで聞きました。","Saya mendengarnya dari berita."],["伝えます","つたえます","tsutaemasu","Menyampaikan","Kata kerja","先生に伝えます。","Saya menyampaikannya kepada guru."]],
  [["なさい","なさい","nasai","Lakukan","Ungkapan","宿題をしなさい。","Kerjakanlah PR."],["いけません","いけません","ikemasen","Tidak boleh","Ungkapan","ここで走ってはいけません。","Tidak boleh berlari di sini."],["禁止","きんし","kinshi","Larangan","Kata benda","禁煙です。","Larangan merokok."]],
  [["なくても","なくても","nakute mo","Tidak perlu","Ungkapan","明日は来なくてもいいです。","Besok tidak harus datang."],["なくてはいけません","なくてはいけません","nakute wa ikemasen","Harus","Ungkapan","薬を飲まなくてはいけません。","Harus minum obat."],["普通","ふつう","futsuu","Biasanya","Kata keterangan","普通は朝勉強します。","Biasanya belajar di pagi hari."]],
  [["ようにします","ようにします","you ni shimasu","Berusaha agar","Ungkapan","毎日起きるようにします。","Saya berusaha bangun setiap hari."],["ようになります","ようになります","you ni narimasu","Menjadi dapat","Ungkapan","日本語が話せるようになります。","Menjadi dapat berbicara bahasa Jepang."],["練習","れんしゅう","renshuu","Latihan","Kata benda","毎日練習します。","Saya berlatih setiap hari."]],
  [["ために","ために","tame ni","Untuk/Agar","Ungkapan","健康のために走ります。","Saya berlari untuk kesehatan."],["によって","によって","ni yotte","Menurut","Ungkapan","人によって違います。","Berbeda menurut orang."],["目的","もくてき","mokuteki","Tujuan","Kata benda","目的を確認します。","Saya memastikan tujuan."]],
  [["てくる","てくる","te kuru","Mulai terjadi","Ungkapan","雨が降ってきます。","Hujan mulai turun."],["ていく","ていく","te iku","Terus berubah","Ungkapan","町が変わっていきます。","Kota terus berubah."],["最近","さいきん","saikin","Belakangan ini","Kata keterangan","最近忙しいです。","Belakangan ini sibuk."]],
  [["間","あいだ","aida","Selama","Kata benda","授業の間に寝ません。","Saya tidak tidur selama pelajaran."],["間に","あいだに","aida ni","Dalam periode","Ungkapan","休みの間に勉強します。","Saya belajar selama masa libur."],["間に合います","まにあいます","maniaimasu","Tepat waktu","Kata kerja","電車に間に合います。","Saya tepat waktu naik kereta."]],
  [["くらい","くらい","kurai","Sekitar","Ungkapan","三時間くらいかかります。","Memakan waktu sekitar tiga jam."],["ほど","ほど","hodo","Sebesar","Ungkapan","先週ほど暑くありません。","Tidak sepanas pekan lalu."],["比べます","くらべます","kurabemasu","Membandingkan","Kata kerja","値段を比べます。","Saya membandingkan harga."]],
  [["うちに","うちに","uchi ni","Sebelum waktu","Ungkapan","明るいうちに帰ります。","Saya pulang saat masih terang."],["たとたんに","たとたんに","ta totan ni","Begitu","Ungkapan","ドアを開けたとたんに寒いです。","Begitu pintu dibuka, dingin."],["後","あと","ato","Sesudah","Kata benda","仕事の後で勉強します。","Saya belajar setelah bekerja."]],
  [["ようです","ようです","you desu","Nampaknya","Ungkapan","外は暑いようです。","Nampaknya di luar panas."],["らしいです","らしいです","rashii desu","Sepertinya","Ungkapan","彼は忙しいらしいです。","Sepertinya dia sibuk."],["感じます","かんじます","kanjimasu","Merasa","Kata kerja","寒いと感じます。","Saya merasa dingin."]],
  [["の","の","no","Nominalisasi","Ungkapan","日本へ行くのが好きです。","Saya suka pergi ke Jepang."],["こと","こと","koto","Hal bahwa","Ungkapan","早く寝ることが大切です。","Tidur lebih awal itu penting."],["知らない","しらない","shiranai","Tidak tahu","Kata sifat-i","名前を知らないです。","Saya tidak tahu namanya."]],
  [["なら","なら","nara","Kalau","Ungkapan","東京に行くなら新幹線です。","Kalau ke Tokyo, naik shinkansen."],["ば","ば","ba","Jika","Ungkapan","安ければ買います。","Jika murah, saya beli."],["いいですか","いいですか","ii desu ka","Boleh?","Ungkapan","ここに座ってもいいですか。","Boleh duduk di sini?"]],
  [["ところです","ところです","tokoro desu","Sedang hampir","Ungkapan","今、食べるところです。","Saya baru akan makan."],["ばかり","ばかり","bakari","Hanya","Ungkapan","遊んでばかりいます。","Hanya bermain terus."],["続けます","つづけます","tsuzukemasu","Melanjutkan","Kata kerja","勉強を続けます。","Saya melanjutkan belajar."]],
  [["はずです","はずです","hazu desu","Seharusnya","Ungkapan","試験は明日のはずです。","Seharusnya ujian besok."],["わけです","わけです","wake desu","Jadi","Ungkapan","だから休みだったわけです。","Jadi itulah sebabnya libur."],["結局","けっきょく","kekkyoku","Pada akhirnya","Kata keterangan","結局行きませんでした。","Pada akhirnya saya tidak pergi."]]
];

let state = JSON.parse(localStorage.getItem("minnaState") || "{}");
state.completed = state.completed || [];
state.saved = state.saved || [];
state.quizHistory = state.quizHistory || [];
state.daily = state.daily || 1;
state.kotobaStatus = state.kotobaStatus || {};

let currentLesson = null;
let quizIndex = 0;
let quizScore = 0;
let quizAnswers = [];

function saveState() { localStorage.setItem("minnaState", JSON.stringify(state)); }
function chapterName(i) { return chapters[i][0]; }
function isCompleted(i) { return state.completed.includes(i + 1); }

function navMarkup() {
  document.getElementById("mainNav").innerHTML = navGroups.map(group => `
    <details class="nav-group" data-nav-group="${group.title}">
      <summary class="nav-group-title"><span class="nav-group-name"><span class="nav-group-icon" aria-hidden="true">${group.icon}</span>${group.title}</span></summary>
      <div class="nav-group-items">${navItems.filter(item=>group.pages.includes(item[0])).map(item=>
        `<button class="nav-item" data-page="${item[0]}"><span class="nav-icon">${item[1]}</span><span>${item[2]}</span></button>`
      ).join("")}</div>
    </details>`
  ).join("");
}

function setActive(page) {
  let activeItem=null;
  document.querySelectorAll(".nav-item").forEach(button=>{
    const active=button.dataset.page===page||(page==="lesson"&&button.dataset.page==="lessons");
    button.classList.toggle("active",active);
    if(active)activeItem=button;
  });
  const activeGroup=activeItem?.closest(".nav-group");
  document.querySelectorAll(".nav-group").forEach(group=>{group.open=group===activeGroup;});
}

function lessonTile(i) {
  const c = chapters[i];
  return `<button class="lesson-tile ${isCompleted(i) ? "done" : ""}" data-lesson="${i}">
    <span class="chapter">BAB ${i+1}</span><h3>${c[0]}</h3>
    <p>${c[2]}</p>
  </button>`;
}

const kanaChartRows = {
  basic: [
    ["Vokal","あ い う え お","ア イ ウ エ オ",["a","i","u","e","o"]],
    ["K","か き く け こ","カ キ ク ケ コ",["ka","ki","ku","ke","ko"]],
    ["S","さ し す せ そ","サ シ ス セ ソ",["sa","shi","su","se","so"]],
    ["T","た ち つ て と","タ チ ツ テ ト",["ta","chi","tsu","te","to"]],
    ["N","な に ぬ ね の","ナ ニ ヌ ネ ノ",["na","ni","nu","ne","no"]],
    ["H","は ひ ふ へ ほ","ハ ヒ フ ヘ ホ",["ha","hi","fu","he","ho"]],
    ["M","ま み む め も","マ ミ ム メ モ",["ma","mi","mu","me","mo"]],
    ["Y","や ゆ よ","ヤ ユ ヨ",["ya","yu","yo"]],
    ["R","ら り る れ ろ","ラ リ ル レ ロ",["ra","ri","ru","re","ro"]],
    ["W","わ を","ワ ヲ",["wa","o"]],
    ["N akhir","ん","ン",["n"]]
  ],
  dakuten: [
    ["G","が ぎ ぐ げ ご","ガ ギ グ ゲ ゴ",["ga","gi","gu","ge","go"]],
    ["Z","ざ じ ず ぜ ぞ","ザ ジ ズ ゼ ゾ",["za","ji","zu","ze","zo"]],
    ["D","だ ぢ づ で ど","ダ ヂ ヅ デ ド",["da","ji","zu","de","do"]],
    ["B","ば び ぶ べ ぼ","バ ビ ブ ベ ボ",["ba","bi","bu","be","bo"]],
    ["P","ぱ ぴ ぷ ぺ ぽ","パ ピ プ ペ ポ",["pa","pi","pu","pe","po"]]
  ],
  combo: [
    ["K + Y","きゃ きゅ きょ","キャ キュ キョ",["kya","kyu","kyo"]],
    ["SH + Y","しゃ しゅ しょ","シャ シュ ショ",["sha","shu","sho"]],
    ["CH + Y","ちゃ ちゅ ちょ","チャ チュ チョ",["cha","chu","cho"]],
    ["N + Y","にゃ にゅ にょ","ニャ ニュ ニョ",["nya","nyu","nyo"]],
    ["H + Y","ひゃ ひゅ ひょ","ヒャ ヒュ ヒョ",["hya","hyu","hyo"]],
    ["M + Y","みゃ みゅ みょ","ミャ ミュ ミョ",["mya","myu","myo"]],
    ["R + Y","りゃ りゅ りょ","リャ リュ リョ",["rya","ryu","ryo"]],
    ["G + Y","ぎゃ ぎゅ ぎょ","ギャ ギュ ギョ",["gya","gyu","gyo"]],
    ["J + Y","じゃ じゅ じょ","ジャ ジュ ジョ",["ja","ju","jo"]],
    ["B + Y","びゃ びゅ びょ","ビャ ビュ ビョ",["bya","byu","byo"]],
    ["P + Y","ぴゃ ぴゅ ぴょ","ピャ ピュ ピョ",["pya","pyu","pyo"]]
  ]
};
let kanaScript = "hiragana";
let kanaGroup = "basic";
let kanaQuizScript = "hiragana";
let kanaQuizIndex = 0;
let kanaQuizScore = 0;
let currentKanaQuestion = null;
function kanaRowsFor(script,group) {
  return kanaChartRows[group].map(([label,hira,kata,romaji]) => {
    const chars = (script === "hiragana" ? hira : kata).split(" ");
    return {label,entries:chars.map((character,index)=>({character,romaji:romaji[index]}))};
  });
}
function renderKanaStudy() {
  const scriptName = kanaScript === "hiragana" ? "Hiragana" : "Katakana";
  const groups = [["basic","Dasar"],["dakuten","Dakuten & handakuten"],["combo","Kombinasi yōon"]];
  const rows = kanaRowsFor(kanaScript,kanaGroup);
  const count = rows.reduce((total,row)=>total+row.entries.length,0);
  document.getElementById("app").innerHTML = `<div class="page-heading"><div><h1>Belajar Hiragana & Katakana</h1><p>Kenali bentuk kana, bacaannya, lalu uji ingatan dengan latihan singkat.</p></div><button class="primary-btn" data-kana-quiz="${kanaScript}">Latihan ${scriptName}</button></div>
    <div class="kana-panel"><div class="kana-tabs">${["hiragana","katakana"].map(script=>`<button class="chapter-chip ${kanaScript===script?"active":""}" data-kana-script="${script}">${script==="hiragana"?"あ Hiragana":"ア Katakana"}</button>`).join("")}</div>
    <div class="kana-tabs">${groups.map(([id,label])=>`<button class="chapter-chip ${kanaGroup===id?"active":""}" data-kana-group="${id}">${label}</button>`).join("")}</div>
    <p class="kana-caption">${scriptName} · ${count} karakter · Pilih satu baris untuk mengulang bentuk dan bacaannya.</p>
    <div class="kana-chart">${rows.map(row=>`<section class="kana-row"><h3>${row.label}</h3><div class="kana-cells">${row.entries.map(entry=>`<article class="kana-card"><strong lang="ja">${entry.character}</strong><span>${entry.romaji}</span></article>`).join("")}</div></section>`).join("")}</div></div>`;
}
function startKanaQuiz(script) {
  kanaQuizScript = script;
  kanaQuizIndex = 0;
  kanaQuizScore = 0;
  showKanaQuizQuestion();
}
function showKanaQuizQuestion() {
  const all = Object.keys(kanaChartRows).flatMap(group=>kanaRowsFor(kanaQuizScript,group).flatMap(row=>row.entries));
  if (kanaQuizIndex >= 10) {
    document.getElementById("app").innerHTML = `<div class="page-heading"><div><h1>Hasil latihan ${kanaQuizScript}</h1><p>Benar ${kanaQuizScore} dari 10 soal.</p></div><button class="secondary-btn" data-page-go="kana">Kembali ke tabel</button></div><section class="panel kana-result"><strong>${kanaQuizScore}/10</strong><p>${kanaQuizScore>=8?"Bagus, kana makin melekat!":"Coba ulangi tabel lalu latihan lagi."}</p><button class="primary-btn" data-kana-quiz="${kanaQuizScript}">Ulangi latihan</button></section>`;
    return;
  }
  const correct = all[Math.floor(Math.random()*all.length)];
  const options = [correct,...all.filter(item=>item.romaji!==correct.romaji).sort(()=>Math.random()-0.5).slice(0,3)].sort(()=>Math.random()-0.5);
  currentKanaQuestion = correct;
  const scriptName = kanaQuizScript === "hiragana" ? "Hiragana" : "Katakana";
  document.getElementById("app").innerHTML = `<div class="page-heading"><div><h1>Latihan ${scriptName}</h1><p>Soal ${kanaQuizIndex+1} dari 10 · Pilih bacaan yang tepat.</p></div><button class="secondary-btn" data-page-go="kana">Keluar latihan</button></div><section class="quiz-card kana-quiz"><strong class="kana-question" lang="ja">${correct.character}</strong><div class="quiz-options">${options.map(option=>`<button class="quiz-option" data-kana-answer="${option.romaji}">${option.romaji}</button>`).join("")}</div><div id="kanaQuizFeedback"></div></section>`;
}
function renderDashboard() {
  const completed = state.completed.length;
  const avg = state.quizHistory.length ? Math.round(state.quizHistory.reduce((a,b)=>a+b,0)/state.quizHistory.length) : 0;
  const next = completed >= 50 ? 49 : Math.min(completed,49);
  document.getElementById("app").innerHTML = `
    <div class="page-heading"><div><h1>おはようございます！</h1><p>Siap melanjutkan perjalanan belajar Bahasa Jepang hari ini?</p></div>
      <button class="primary-btn" data-page-go="lesson" data-lesson="${next}">Lanjut Belajar →</button></div>
    <div class="stats-grid">
      ${statCard("▤","Bab Selesai",completed,"/ 50 bab")}
      ${statCard("文","Bunpou Dikuasai",Math.min(completed*2,100),"+8 bulan ini")}
      ${statCard("✓","Rata-rata Nilai",`${avg || 0}%`,avg ? "Konsisten" : "Belum ada kuis")}
      ${statCard("◷","Target Harian",`${state.daily} / 2`,`Materi hari ini`)}
    </div>
    <div class="dashboard-grid">
      <div class="panel"><div class="panel-head"><h2>Progress Buku</h2><button data-page-go="progress">Lihat detail</button></div>
        <div class="course-progress">
          ${courseProgress("I","Minna no Nihongo I","Bab 1–25",Math.min(completed,25),25)}
          ${courseProgress("II","Minna no Nihongo II","Bab 26–50",Math.max(0,completed-25),25)}
        </div>
      </div>
      <div class="panel"><div class="panel-head"><h2>Belajar Selanjutnya</h2></div>
        <div class="lesson-card"><div class="lesson-number">${next+1}</div><div><strong>${chapterName(next)}</strong><span>Bab ${next+1} · Minna no Nihongo ${next<25?"I":"II"}</span></div>
        <button class="icon-btn" data-page-go="lesson" data-lesson="${next}">→</button></div>
      </div>
    </div>
    <div class="panel" style="margin-top:18px"><div class="panel-head"><h2>Materi Terakhir</h2><button data-page-go="lessons">Semua materi</button></div>
      <div class="lesson-grid">${[Math.max(0,next-2),Math.max(0,next-1),next,Math.min(49,next+1)].map(i=>lessonTile(i)).join("")}</div>
    </div>`;
}

function statCard(icon,title,value,note) {
  return `<div class="stat-card"><div class="stat-card-top"><span>${title}</span><span class="stat-icon">${icon}</span></div><strong>${value}</strong><small>${note}</small></div>`;
}
function courseProgress(badge,title,desc,value,total) {
  const pct=Math.round(value/total*100);
  return `<div class="course-row"><div class="course-badge">${badge}</div><div class="course-info"><strong>${title}</strong><span style="color:var(--muted);font-size:12px">${desc}</span><div class="progress-track" style="margin-top:8px"><div style="width:${pct}%"></div></div></div><div class="percent">${pct}%</div></div>`;
}

function renderLessons(start=0,end=25,title="Minna no Nihongo I") {
  document.getElementById("app").innerHTML = `<div class="page-heading"><div><h1>${title}</h1><p>Bab ${start+1}–${end}</p></div></div>
  <div class="filter-bar"><input id="lessonSearch" placeholder="Cari bab atau tata bahasa..."><select id="lessonStatus"><option value="all">Semua status</option><option value="done">Sudah selesai</option><option value="todo">Belum dipelajari</option></select></div>
  <div class="lesson-grid" id="lessonGrid">${renderLessonRange(start,end)}</div>`;
  bindLessonFilters(start,end);
}
function renderLessonRange(start,end) {
  return Array.from({length:end-start},(_,n)=>lessonTile(start+n)).join("");
}
function bindLessonFilters(start,end) {
  const search=document.getElementById("lessonSearch"),status=document.getElementById("lessonStatus"),grid=document.getElementById("lessonGrid");
  const filter=()=>{const q=search.value.toLowerCase();grid.innerHTML=Array.from({length:end-start},(_,n)=>start+n).filter(i=>{const text=(chapterName(i)+" "+chapters[i][2]+" "+chapters[i][1].join(" ")).toLowerCase();const okStatus=status.value==="all"||(status.value==="done"===isCompleted(i));return text.includes(q)&&okStatus}).map(i=>lessonTile(i)).join("")||`<p>Materi tidak ditemukan.</p>`};
  search.oninput=filter;status.onchange=filter;
}

function patternDetails(i) {
  const catalog=bunpouCatalog[i] || [];
  const bab1Notes = [
    {
      simple:"Pola ini dipakai untuk mengenalkan orang atau menyebutkan siapa dia. Arti mudahnya: “A adalah B.”",
      parts:["N pertama adalah orang atau hal yang sedang dibicarakan.","は dibaca wa. Partikel ini memberi tahu kita siapa atau apa yang sedang dibicarakan.","N kedua memberi tahu nama, pekerjaan, negara, atau statusnya.","です adalah penutup sopan. Letakkan di akhir kalimat."],
      use:"Pakai pola ini saat memperkenalkan diri atau orang lain, misalnya untuk menyebut nama, pekerjaan, atau asal negara.",
      mistake:"は ditulis ha, tetapi saat menjadi partikel dibaca wa. Jangan lupa です di akhir jika ingin berbicara sopan.",
      compare:"Ini kalimat pernyataan. Kalau ingin bilang “bukan”, pakai ではありません. Kalau ingin bertanya, tambahkan か."
    },
    {
      simple:"Pola ini dipakai untuk mengatakan bahwa sesuatu bukan orang atau hal tertentu. Arti mudahnya: “A bukan B.”",
      parts:["N pertama adalah orang atau hal yang sedang dibicarakan.","は dibaca wa dan menandai topik kalimat.","N kedua adalah hal yang kita sangkal atau katakan bukan dirinya.","ではありません berarti “bukan” dengan cara yang sopan."],
      use:"Pakai saat menjawab atau menjelaskan bahwa nama, pekerjaan, negara, atau status seseorang berbeda.",
      mistake:"Jangan menaruh です sebelum ではありません. Bentuknya langsung: N は N ではありません. Dalam percakapan, じゃありません juga sering dipakai.",
      compare:"Pola ini adalah bentuk negatif dari N は N です. Bentuk ではありません terdengar lebih lengkap dan sopan; じゃありません lebih singkat."
    },
    {
      simple:"Pola ini dipakai untuk bertanya apakah A adalah B. Arti mudahnya: “Apakah A itu B?”",
      parts:["Mulai dengan orang atau hal yang ingin ditanyakan.","は dibaca wa dan menandai topik.","Sebutkan informasi yang ingin dipastikan.","Tambahkan か di akhir. か membuat kalimat menjadi pertanyaan sopan."],
      use:"Pakai saat ingin memastikan nama, pekerjaan, negara, atau status seseorang. Saat berbicara, suara biasanya naik sedikit di akhir.",
      mistake:"Susunan kalimatnya tetap sama. Cukup tambahkan か di akhir; tidak perlu memindahkan kata-katanya.",
      compare:"Kalimat tanpa か menyampaikan informasi. Kalimat dengan か menanyakan informasi. Jawaban sederhana bisa dimulai dengan はい (ya) atau いいえ (tidak)."
    }
  ];
  return catalog.map((b,index)=>{
    const note=i===0?bab1Notes[index]:null;
    const simple=note?.simple||`Pola ini dipakai untuk ${b[3].charAt(0).toLowerCase()+b[3].slice(1)}. Baca rumusnya pelan-pelan, lalu lihat contoh kalimat di bagian bawah.`;
    const parts=note?.parts||[b[2],`Arti pola ini: ${b[3]}.`,`Gunakan bentuk kata seperti yang tertulis di rumus.`];
    const use=note?.use||`Pakai pola ini saat kamu ingin ${b[3].charAt(0).toLowerCase()+b[3].slice(1)}.`;
    const mistake=note?.mistake||"Periksa lagi urutan kata dan partikel. Ikuti rumusnya, lalu cocokkan dengan contoh di bawah.";
    const compare=note?.compare||"Lihat contoh kalimat di bawah. Perhatikan bagian yang tetap dan bagian yang berubah.";
    return `<article class="pattern"><h3>${b[0]}</h3><div class="formula"><strong>Rumus:</strong> ${b[1]}</div>
      <div class="explanation"><strong>Gampangnya:</strong> ${simple}</div>
      <div class="pattern-meta"><div><strong>Bagian-bagiannya</strong><ul>${parts.map(part=>`<li>${part}</li>`).join("")}</ul></div><div><strong>Cara membentuk</strong>${b[2]}</div></div>
      <div class="pattern-meta"><div><strong>Kapan dipakai?</strong>${use}</div><div><strong>Hati-hati</strong>${mistake}</div></div>
      <div class="explanation"><strong>Bedanya:</strong> ${compare}</div></article>`;
  }).join("");
}

function renderLesson(i) {
  currentLesson=i;
  const c=chapters[i];
  const chapterExamples=getChapterExamples(i);
  const kaiwa=kaiwaExtendedCatalog[i]||[];
  document.getElementById("app").innerHTML=`<div class="page-heading"><div><h1>Bab ${i+1}: ${c[0]}</h1><p>Minna no Nihongo ${i<25?"I":"II"}</p></div><button class="secondary-btn" id="saveLesson">${state.saved.includes(i+1)?"★ Tersimpan":"☆ Simpan materi"}</button></div>
  <div class="panel" style="margin-bottom:14px"><div class="panel-head"><h2>Tujuan Pembelajaran</h2></div><p style="margin:0;line-height:1.7">${c[2]} Setelah bab ini, pengguna diharapkan mampu mengenali rumus, menerapkan pola dalam percakapan, dan menjelaskan kesalahan umum.</p></div>
  ${patternDetails(i)}
  <div class="panel" style="margin-bottom:14px"><div class="panel-head"><h2>Contoh Kalimat Bab ${i+1}</h2><span>${chapterExamples.length} contoh</span></div><div class="kaiwa-lines">${chapterExamples.map((item,n)=>`<div class="kaiwa-line"><strong>Contoh ${n+1}</strong><div><span class="japanese">${item[0]}</span><br><span style="color:var(--muted)">Romaji: ${item[1]}</span>${item[2]?`<br><span style="color:var(--muted)">Arti: ${item[2]}</span>`:""}</div></div>`).join("")}</div></div>
  <div class="panel" style="margin-bottom:14px"><div class="panel-head"><h2>Kaiwa — Percakapan Bab ${i+1}</h2></div><div class="kaiwa-lines"><div class="kaiwa-line"><strong>Dialog</strong><div>${kaiwa[0]?.replaceAll("／","<br>")||"Percakapan belum tersedia."}</div></div><div class="kaiwa-line"><strong>Romaji</strong><div>${kaiwa[1]?.replaceAll("／","<br>")||"Romaji belum tersedia."}</div></div><div class="kaiwa-line"><strong>Terjemahan</strong><div>${kaiwa[2]?.replaceAll("／","<br>")||"Terjemahan belum tersedia."}</div></div><div class="kaiwa-line"><strong>Penjelasan</strong><div>${kaiwaCatalog[i]?.[2]||"Dialog menggunakan pola dan kosakata sesuai Bab "+(i+1)+"."}</div></div></div></div>
  <div class="panel"><div class="panel-head"><h2>Latihan Singkat Bab ${i+1}</h2></div><p>Menyatakan: “Saya belajar Bahasa Jepang setiap hari.”</p><div class="filter-bar"><input id="translationInput" placeholder="Contoh: 私は毎日日本語を勉強します。"><button class="primary-btn" id="checkTranslation">Periksa</button></div><div id="translationResult"></div></div>
  <div style="display:flex;justify-content:flex-end;margin-top:16px"><button class="primary-btn" id="completeLesson">Tandai Selesai & lanjutkan</button></div>`;
  document.getElementById("saveLesson").onclick=toggleSave;
  document.getElementById("checkTranslation").onclick=checkTranslation;
  document.getElementById("completeLesson").onclick=completeLesson;
}
function toggleSave() {
  if(!currentLesson && currentLesson!==0)return;
  const n=currentLesson+1;
  state.saved=state.saved.includes(n)?state.saved.filter(x=>x!==n):[...state.saved,n];saveState();
  document.getElementById("saveLesson").textContent=state.saved.includes(n)?"★ Tersimpan":"☆ Simpan materi";toast(state.saved.includes(n)?"Materi ditambahkan ke favorit":"Materi dihapus dari favorit");
}
function checkTranslation() {
  const v=document.getElementById("translationInput").value.trim();
  document.getElementById("translationResult").innerHTML=v.includes("毎日")&&v.includes("日本語")&&v.includes("勉強")?`<div class="explanation">Jawaban benar: Pola ini menggunakan は untuk topik, 毎日 untuk keterangan waktu, を untuk objek, dan します untuk predikat.</div>`:`<div class="explanation">Belum tepat. Jawaban yang baik: <strong>私は毎日日本語を勉強します。</strong></div>`;
}
function completeLesson() {
  const n=currentLesson+1;
  if(!state.completed.includes(n)){state.completed.push(n);state.daily=Math.min(2,state.daily+1);}
  saveState();toast(`Bab ${n} ditandai selesai`);
  if(n<50)renderLesson(n);else renderDashboard();
}

function renderGrammar() {
  document.getElementById("app").innerHTML=`<div class="page-heading"><div><h1>Bunpou</h1><p>Pola tata bahasa Minna no Nihongo Bab 1–50</p></div></div>
  <div class="filter-bar"><input id="grammarSearch" placeholder="Cari pola, mis. てもいいです"><select id="grammarBook"><option value="all">Semua buku</option><option value="1">Shokyuu I</option><option value="2">Shokyuu II</option></select></div>
  <div id="grammarList">${renderGrammarRange()}</div>`;
  const search=document.getElementById("grammarSearch"),book=document.getElementById("grammarBook");
  const filter=()=>{const q=search.value.toLowerCase();let list=chapters.map((c,i)=>({c,i})).filter(x=>book.value==="all"||(book.value==="1"?x.i<25:x.i>=25)).filter(x=>(x.c[0]+" "+x.c[1].join(" ")).toLowerCase().includes(q));
  document.getElementById("grammarList").innerHTML=list.map(x=>`<button class="lesson-card" data-lesson="${x.i}" style="width:100%;text-align:left"><div class="lesson-number">${x.i+1}</div><div><strong>Bab ${x.i+1}: ${x.c[0]}</strong><span>${x.c[1].join(" · ")}</span></div></button>`).join("")||"Tidak ada pola ditemukan.";
  };search.oninput=filter;book.onchange=filter;
}
function renderGrammarRange(){return chapters.map((c,i)=>`<button class="lesson-card" data-lesson="${i}" style="width:100%;text-align:left"><div class="lesson-number">${i+1}</div><div><strong>Bab ${i+1}: ${c[0]}</strong><span>${c[1].join(" · ")}</span></div></button>`).join("")}

function renderVocabulary() {
  renderKotobaChapter(0);
}
function renderWords(){return vocabulary.map(w=>`<div class="word-card"><strong>${w[0]} <small style="font-size:12px;color:var(--muted)">${w[1]}</small></strong><span>${w[2]} · ${w[3]} · ${w[4]}</span><span><b>Contoh:</b> ${w[5]}<br>${w[6]}</span></div>`).join("")}

const kotobaSupplement = [
  ["水","みず","mizu","Air","Kata benda","毎日水を飲みます。","Saya minum air setiap hari."],
  ["新聞","しんぶん","shinbun","Surat kabar","Kata benda","朝新聞を読みます。","Saya membaca surat kabar pagi hari."],
  ["電話","でんわ","denwa","Telepon","Kata benda","友達に電話します。","Saya menelepon teman."],
  ["会社","かいしゃ","kaisha","Perusahaan","Kata benda","会社で働きます。","Saya bekerja di perusahaan."],
  ["学校","がっこう","gakkou","Sekolah","Kata benda","学校へ行きます。","Saya pergi ke sekolah."],
  ["友達","ともだち","tomodachi","Teman","Kata benda","友達と勉強します。","Saya belajar bersama teman."],
  ["買います","かいます","kaimasu","Membeli","Kata kerja","本を買います。","Saya membeli buku."],
  ["読みます","よみます","yomimasu","Membaca","Kata kerja","新聞を読みます。","Saya membaca surat kabar."],
  ["聞きます","ききます","kikimasu","Mendengar","Kata kerja","先生の話を聞きます。","Saya mendengarkan penjelasan guru."],
  ["話します","はなします","hanashimasu","Berbicara","Kata kerja","日本語で話します。","Saya berbicara dalam bahasa Jepang."],
  ["勉強します","べんきょうします","benkyou shimasu","Belajar","Kata kerja","毎日勉強します。","Saya belajar setiap hari."],
  ["働きます","はたらきます","hatarakimasu","Bekerja","Kata kerja","銀行で働きます。","Saya bekerja di bank."],
  ["休みます","やすみます","yasumimasu","Beristirahat","Kata kerja","土曜日に休みます。","Saya beristirahat pada hari Sabtu."],
  ["始まります","はじまります","hajimarimasu","Mulai","Kata kerja","授業が九時に始まります。","Pelajaran mulai pukul sembilan."],
  ["終わります","おわります","owarimasu","Selesai","Kata kerja","仕事が六時に終わります。","Pekerjaan selesai pukul enam."],
  ["便利","べんり","benri","Praktis","Kata sifat-na","この町は便利です。","Kota ini praktis."],
  ["元気","げんき","genki","Sehat/bersemangat","Kata sifat-na","おかげさまで元気です。","Alhamdulillah saya sehat."],
  ["簡単","かんたん","kantan","Sederhana","Kata sifat-na","この問題は簡単です。","Soal ini sederhana."],
  ["忙しい","いそがしい","isogashii","Sibuk","Kata sifat-i","今日は忙しいです。","Hari ini saya sibuk."],
  ["楽しい","たのしい","tanoshii","Menyenangkan","Kata sifat-i","旅行は楽しいです。","Perjalanan menyenangkan."],
  ["よく","よく","yoku","Sering/baik","Kata keterangan","よく図書館へ行きます。","Saya sering pergi ke perpustakaan."],
  ["毎日","まいにち","mainichi","Setiap hari","Kata keterangan","毎日日本語を勉強します。","Saya belajar bahasa Jepang setiap hari."],
  ["いつ","いつ","itsu","Kapan","Kata tanya","日本へいつ行きますか。","Kapan Anda pergi ke Jepang?"],
  ["どれ","どれ","dore","Yang mana","Kata tanya","どれがあなたの本ですか。","Buku milik Anda yang mana?"],
  ["そして","そして","soshite","Dan/lalu","Kata sambung","朝食べて、そして出かけます。","Saya sarapan lalu pergi."],
  ["でも","でも","demo","Namun","Kata sambung","高いですが、買います。","Mahal, namun saya membelinya."],
  ["すみません","すみません","sumimasen","Maaf/permisi","Ungkapan sehari-hari","すみません、駅はどこですか。","Maaf, stasiun ada di mana?"],
  ["お願いします","おねがいします","onegai shimasu","Mohon","Ungkapan sehari-hari","もう一度お願いします。","Mohon sekali lagi."],
  ["銀行","ぎんこう","ginkou","Bank","Kata benda","銀行は駅の近くです。","Bank ada dekat stasiun."],
  ["郵便局","ゆうびんきょく","yuubinkyoku","Pos","Kata benda","郵便局で切手を買います。","Saya membeli perangko di kantor pos."],
  ["図書館","としょかん","toshokan","Perpustakaan","Kata benda","図書館で本を読みます。","Saya membaca buku di perpustakaan."],
  ["病院","びょういん","byouin","Rumah sakit","Kata benda","病院へ行きます。","Saya pergi ke rumah sakit."],
  ["駅","えき","eki","Stasiun","Kata benda","駅はどこですか。","Stasiun ada di mana?"],
  ["教室","きょうしつ","kyoushitsu","Kelas","Kata benda","教室に先生がいます。","Guru ada di kelas."],
  ["部屋","へや","heya","Kamar","Kata benda","部屋はきれいです。","Kamar bersih."],
  ["机","つくえ","tsukue","Meja","Kata benda","机の上に本があります。","Ada buku di atas meja."],
  ["椅子","いす","isu","Kursi","Kata benda","椅子に座ります。","Saya duduk di kursi."],
  ["時計","とけい","tokei","Jam","Kata benda","時計を見ます。","Saya melihat jam."],
  ["傘","かさ","kasa","Payung","Kata benda","傘を持って行きます。","Saya pergi membawa payung."],
  ["靴","くつ","kutsu","Sepatu","Kata benda","靴を脱ぎます。","Saya melepas sepatu."],
  ["服","ふく","fuku","Pakaian","Kata benda","新しい服を買います。","Saya membeli pakaian baru."],
  ["財布","さいふ","saifu","Dompet","Kata benda","財布にお金があります。","Ada uang di dompet."],
  ["鍵","かぎ","kagi","Kunci","Kata benda","鍵を探します。","Saya mencari kunci."],
  ["料理","りょうり","ryouri","Masakan","Kata benda","料理を作ります。","Saya membuat masakan."],
  ["朝ご飯","あさごはん","asagohan","Sarapan","Kata benda","朝ご飯を食べます。","Saya makan sarapan."],
  ["昼ご飯","ひるごはん","hirugohan","Makan siang","Kata benda","昼ご飯を一緒に食べます。","Kita makan siang bersama."],
  ["晩ご飯","ばんごはん","bangohan","Makan malam","Kata benda","晩ご飯を作ります。","Saya membuat makan malam."],
  ["出かけます","でかけます","dekakemasu","Pergi keluar","Kata kerja","友達と出かけます。","Saya pergi keluar bersama teman."],
  ["会います","あいます","aimasu","Bertemu","Kata kerja","駅で友達に会います。","Saya bertemu teman di stasiun."],
  ["貸します","かします","kashimasu","Meminjamkan","Kata kerja","友達に本を貸します。","Saya meminjamkan buku kepada teman."],
  ["借ります","かります","karimasu","Meminjam","Kata kerja","図書館で本を借ります。","Saya meminjam buku dari perpustakaan."],
  ["開けます","あけます","akemasu","Membuka","Kata kerja","窓を開けます。","Saya membuka jendela."],
  ["閉めます","しめます","shimemasu","Menutup","Kata kerja","ドアを閉めます。","Saya menutup pintu."],
  ["書きます","かきます","kakimasu","Menulis","Kata kerja","手紙を書きます。","Saya menulis surat."],
  ["泳ぎます","およぎます","oyogimasu","Berenang","Kata kerja","夏に海で泳ぎます。","Saya berenang di laut pada musim panas."],
  ["走ります","はしります","hashirimasu","Berlari","Kata kerja","公園を走ります。","Saya berlari di taman."],
  ["待ちます","まちます","machimasu","Menunggu","Kata kerja","駅で友達を待ちます。","Saya menunggu teman di stasiun."],
  ["座ります","すわります","suwarimasu","Duduk","Kata kerja","椅子に座ります。","Saya duduk di kursi."],
  ["立ちます","たちます","tachimasu","Berdiri","Kata kerja","そこに立ちます。","Saya berdiri di sana."],
  ["分かります","わかります","wakarimasu","Mengerti","Kata kerja","この説明が分かります。","Saya mengerti penjelasan ini."],
  ["あります","あります","arimasu","Ada","Kata kerja","机の上に時計があります。","Ada jam di atas meja."],
  ["います","います","imasu","Ada","Kata kerja","庭に猫がいます。","Ada kucing di taman."],
  ["有名","ゆうめい","yuumei","Terkenal","Kata sifat-na","この店は有名です。","Toko ini terkenal."],
  ["広い","ひろい","hiroi","Luas","Kata sifat-i","部屋が広いです。","Kamarnya luas."],
  ["狭い","せまい","semai","Sempit","Kata sifat-i","道が狭いです。","Jalan sempit."],
  ["近い","ちかい","chikai","Dekat","Kata sifat-i","駅が近いです。","Stasiun dekat."],
  ["遠い","とおい","tooi","Jauh","Kata sifat-i","空港が遠いです。","Bandara jauh."],
  ["弱い","よわい","yowai","Lemah","Kata sifat-i","風が弱いです。","Anginnya lemah."],
  ["強い","つよい","tsuyoi","Kuat","Kata sifat-i","風が強いです。","Anginnya kuat."],
  ["少し","すこし","sukoshi","Sedikit","Kata keterangan","少し待ってください。","Tolong tunggu sedikit."],
  ["少ない","すくない","sukunai","Sedikit","Kata sifat-i","時間が少ないです。","Waktu sedikit."],
  ["沢山","たくさん","takusan","Banyak","Kata keterangan","人が沢山います。","Ada banyak orang."],
  ["もう","もう","mou","Sudah/lagi","Kata keterangan","もう食べました。","Sudah makan."],
  ["まだ","まだ","mada","Belum","Kata keterangan","まだ終わりません。","Belum selesai."],
  ["ちょうど","ちょうど","choudo","Tepat","Kata keterangan","ちょうど九時です。","Tepat pukul sembilan."],
  ["なぜ","なぜ","naze","Mengapa","Kata tanya","なぜ学校へ行きませんか。","Mengapa tidak pergi ke sekolah?"],
  ["いくら","いくら","ikura","Berapa harga","Kata tanya","この本はいくらですか。","Buku ini berapa harganya?"],
  ["それから","それから","sorekara","Sesudah itu","Kata sambung","食べて、それから出かけます。","Setelah makan, lalu pergi keluar."],
  ["まず","まず","mazu","Pertama-tama","Kata sambung","まず名前を書いてください。","Pertama-tama tuliskan nama."],
  ["大丈夫","だいじょうぶ","daijoubu","Tidak apa-apa","Ungkapan sehari-hari","はい、大丈夫です。","Ya, tidak apa-apa."]
];

function getKotobaWords(index) {
  const parseRows = value => (value || "").split(";").filter(Boolean).map(item => {
    const fields = item.split("|");
    return Array.from({length:12},(_,index) => fields[index] ?? "");
  });
  const katakanaRows = (window.KATAKANA_PER_BAB?.[index] || []).map(headword => {
    const item = (window.KAMUS_KATAKANA || []).find(entry => entry.startsWith(`${headword}|`));
    if (!item) return null;
    const [kanaWord,hiragana,romaji,arti,jenis,example,exampleRomaji,translation] = item.split("|");
    const isVerb = jenis === "Kata kerja";
    return [kanaWord,hiragana,romaji,arti,jenis,example,exampleRomaji,translation,isVerb?kanaWord.replace(/します$/u,"する"):"",kanaWord,isVerb?"Fukisoku":"","Kosakata Katakana pendamping."];
  }).filter(Boolean);
  const sourceRows = [
    ...parseRows(window.KOTOBA_PENDAMPING?.[index]),
    ...parseRows(window.KOTOBA_TAMBAHAN?.[index]),
    ...parseRows(window.KOTOBA_PENGAYAAN?.[index])
  ];
  const originalRows = (kotobaSeeds[index] || []).map(w =>
    [w[0],w[1],w[2],w[3],w[4],w[5],"",w[6],"","","",""]
  );
  const unique = new Map();
  [...sourceRows,...originalRows,...katakanaRows].forEach(w => unique.set(`${w[0]}|${w[1]}`,w));
  return [...unique.values()];
}

let kotobaChapter = 0;
let flashcardIndex = 0;
let flashcardFlipped = false;
let flashcardAnswerCorrect = false;
let kotobaExerciseIndex = 0;
let kotobaExerciseScore = 0;
let currentKotobaQuestion = null;
let flashcardQueue = [];

function renderKotobaChapter(index) {
  kotobaChapter = index;
  flashcardIndex = 0;
  flashcardFlipped = false;
  flashcardAnswerCorrect = false;
  const words = getKotobaWords(index);
  const combinedExamples = getChapterExamples(index);
  flashcardQueue = [...words];
  const types = [...new Set(words.map(w => w[4]))];
  document.getElementById("app").innerHTML = `
    <div class="page-heading"><div><h1>Kotoba — Bab ${index+1}</h1><p>${chapterName(index)} · Minna no Nihongo ${index<25?"I":"II"}</p></div>
      <button class="secondary-btn" data-view-bunpou="${index}">Lihat Bunpou Bab ${index+1}</button></div>
    <div class="chapter-strip">${chapters.map((c,i)=>`<button class="chapter-chip ${i===index?"active":""}" data-kotoba-chapter="${i}">Bab ${i+1}</button>`).join("")}</div>
    <div class="source-note">${words.length} kosakata pendamping orisinal untuk topik Bab ${index+1}; bukan transkripsi atau daftar resmi Minna no Nihongo.</div>
    <div class="kotoba-layout">
      <section>
        <div class="kotoba-tools"><input id="kotobaSearch" placeholder="Cari hiragana, kanji, romaji, atau arti..."><select id="kotobaType"><option value="all">Semua jenis</option>${types.map(t=>`<option>${t}</option>`).join("")}</select><button class="primary-btn" id="kotobaExerciseBtn">Latihan Bab</button></div>
        <div class="kotoba-table-wrap"><table class="kotoba-table"><thead><tr><th>No.</th><th>Bahasa Jepang (Kanji/Kana)</th><th>Hiragana</th><th>Romaji</th><th>Arti</th><th>Jenis</th></tr></thead><tbody id="kotobaTableBody"></tbody></table></div>
        <div class="panel" style="margin-top:14px"><div class="panel-head"><h2>Pola gabungan Bab ${index+1}</h2></div><p style="color:var(--muted)">Bunpou: <strong>${chapters[index][1].join(" · ")}</strong></p><div class="kaiwa-lines">${combinedExamples.map((example,exampleIndex)=>`<div class="kaiwa-line"><strong>${example[3] || `Contoh ${exampleIndex+1}`}</strong><div>${example[0]}<br><span style="color:var(--muted)">Romaji: ${example[1]}</span>${example[2]?`<br><span style="color:var(--muted)">Arti: ${example[2]}</span>`:""}</div></div>`).join("")}</div></div>
      </section>
      <aside><div class="panel-head"><h2>Flashcard</h2><button class="secondary-btn" id="shuffleFlashcards" style="height:32px;padding:0 10px">Acak</button><span id="flashcardCount"></span></div><div id="flashcardArea"></div></aside>
    </div>`;
  bindKotobaTable();
  renderFlashcard();
  document.getElementById("kotobaExerciseBtn").onclick = renderKotobaExercise;
  document.getElementById("shuffleFlashcards").onclick = () => { flashcardQueue.sort(()=>Math.random()-0.5); flashcardIndex=0; flashcardFlipped=false; flashcardAnswerCorrect=false; renderFlashcard(); };
}

function bindKotobaTable() {
  const search = document.getElementById("kotobaSearch");
  const type = document.getElementById("kotobaType");
  const update = () => {
    const q = search.value.toLowerCase();
    const selected = type.value;
    const words = getKotobaWords(kotobaChapter).map((word,index)=>({word,index})).filter(({word}) =>
      (selected === "all" || word[4] === selected) &&
      word.join(" ").toLowerCase().includes(q)
    );
    document.getElementById("kotobaTableBody").innerHTML = words.map(({word:w,index},n) =>
      `<tr data-kotoba-detail="${index}"><td>${n+1}</td><td class="jp-cell">${w[0]}</td><td>${w[1]}</td><td>${w[2]}</td><td>${w[3]}</td><td><span class="type-tag">${w[4]}</span></td></tr>`
    ).join("") || `<tr><td colspan="6">Kosakata tidak ditemukan.</td></tr>`;
  };
  search.oninput = update;
  type.onchange = update;
  update();
}

function showKotobaDetail(wordIndex) {
  const w = getKotobaWords(kotobaChapter)[wordIndex];
  if (!w) return;
  const isVerb = w[4] === "Kata kerja";
  document.body.insertAdjacentHTML("beforeend", `
    <div class="modal-backdrop" id="kotobaModal">
      <div class="modal">
        <div class="modal-head"><div><span class="type-tag">${w[4]}</span><h2>${w[0]}</h2></div><button class="modal-close" id="closeKotobaModal">×</button></div>
        <div class="detail-grid">
          <div class="detail-item"><span>Hiragana</span><strong>${w[1]}</strong></div>
          <div class="detail-item"><span>Romaji</span><strong>${w[2]}</strong></div>
          <div class="detail-item"><span>Arti Bahasa Indonesia</span><strong>${w[3]}</strong></div>
          <div class="detail-item"><span>Bentuk kamus / kelompok</span><strong>${isVerb ? `${w[8]||"Belum diisi"} · ${w[10]||"kelompok belum diisi"}` : "Tidak berlaku"}</strong></div>
          ${w[9]?`<div class="detail-item"><span>Katakana</span><strong>${w[9]}</strong></div>`:""}
        </div>
        <div class="pattern"><h3>Contoh kalimat</h3><div class="example"><strong>${w[5]||"Contoh belum diisi"}</strong><span>Romaji: ${w[6]||"Belum diisi"}</span><span>Terjemahan: ${w[7]||"Belum diisi"}</span></div></div>
        <div class="explanation"><strong>Penggunaan:</strong> ${w[11]||`Kata ini digunakan sebagai ${w[4].toLowerCase()} sesuai konteks kalimat Bab ${kotobaChapter+1}.`}</div>
      </div>
    </div>`);
  document.getElementById("closeKotobaModal").onclick = () => document.getElementById("kotobaModal").remove();
  document.getElementById("kotobaModal").onclick = e => { if (e.target.id === "kotobaModal") e.currentTarget.remove(); };
}

function renderFlashcard() {
  const words = flashcardQueue.length ? flashcardQueue : getKotobaWords(kotobaChapter);
  if (!words.length) {
    document.getElementById("flashcardCount").textContent = "0 kosakata";
    document.getElementById("flashcardArea").innerHTML = `<div class="explanation">Flashcard belum tersedia sampai data kosakata bab ini diimpor.</div>`;
    return;
  }
  const cardIndex = flashcardIndex % words.length;
  const w = words[cardIndex];
  document.getElementById("flashcardCount").textContent = `${cardIndex+1} / ${words.length}`;
  document.getElementById("flashcardArea").innerHTML = `
    <div class="flashcard ${flashcardFlipped?"answered":""}" id="flashcard">
      <div class="flashcard-front"><strong class="front">${w[0]}</strong><span class="flashcard-reading">${w[1]}</span><span class="flashcard-romaji">${w[2]}</span></div>
      ${flashcardFlipped?`<div class="flashcard-feedback ${flashcardAnswerCorrect?"correct":"wrong"}"><strong>${flashcardAnswerCorrect?"Benar!":"Belum tepat."}</strong><br>Arti yang benar: <b>${w[3]}</b><br><span class="japanese">${w[1]}</span> · ${w[2]}${w[5]?`<br><small>Contoh: ${w[5]}${w[7]?` — ${w[7]}`:""}</small>`:""}</div>`:""}
    </div>
    ${flashcardFlipped?"":`<label class="flashcard-prompt" for="flashcardAnswer">Apa arti kata ini dalam Bahasa Indonesia?</label><div class="flashcard-answer"><input id="flashcardAnswer" type="text" autocomplete="off" placeholder="Ketik artinya dalam Bahasa Indonesia"><button class="primary-btn" id="checkFlashcard">Periksa jawaban</button></div>`}
    ${flashcardFlipped?`<button class="primary-btn flashcard-next" id="nextFlashcard">Kartu berikutnya</button>`:""}`;
  document.getElementById("checkFlashcard")?.addEventListener("click",checkFlashcardAnswer);
  document.getElementById("flashcardAnswer")?.addEventListener("keydown",event=>{if(event.key==="Enter")checkFlashcardAnswer();});
  document.getElementById("nextFlashcard")?.addEventListener("click",()=>{
    if(!flashcardAnswerCorrect){
      const missed=flashcardQueue.splice(cardIndex,1)[0];
      flashcardQueue.push(missed);
    }else{
      flashcardIndex++;
    }
    flashcardFlipped=false;
    flashcardAnswerCorrect=false;
    renderFlashcard();
  });
}

function checkFlashcardAnswer(){
  const words=flashcardQueue.length?flashcardQueue:getKotobaWords(kotobaChapter);
  if(!words.length||flashcardFlipped)return;
  const input=document.getElementById("flashcardAnswer");
  const answer=(input?.value||"").trim();
  if(!answer){toast("Ketik arti dalam Bahasa Indonesia terlebih dahulu.");input?.focus();return;}
  const cardIndex=flashcardIndex%words.length;
  const word=words[cardIndex];
  const normalize=value=>String(value||"").toLocaleLowerCase().replace(/[.,!?;:]/gu,"").replace(/\s+/gu," ").trim();
  flashcardAnswerCorrect=word[3].split(/[\/;]/u).some(meaning=>normalize(meaning)===normalize(answer));
  flashcardFlipped=true;
  state.kotobaStatus[`${kotobaChapter+1}:${word[2]}`]=flashcardAnswerCorrect?"hafal":"belum";
  saveState();
  renderFlashcard();
}

function renderKotobaExercise() {
  kotobaExerciseIndex = 0;
  kotobaExerciseScore = 0;
  currentKotobaQuestion = null;
  if (!getKotobaWords(kotobaChapter).length) {
    document.getElementById("app").innerHTML = `<div class="page-heading"><div><h1>Latihan Kotoba Bab ${kotobaChapter+1}</h1><p>Latihan memerlukan daftar kosakata bab yang sudah diverifikasi.</p></div><button class="secondary-btn" id="backToKotoba">← Kembali</button></div><div class="panel"><div class="source-note">Impor data CSV untuk bab ini terlebih dahulu agar soal dibuat dari kosakata sumber, bukan kata acak.</div></div>`;
    document.getElementById("backToKotoba").onclick = () => renderKotobaChapter(kotobaChapter);
    return;
  }
  showKotobaExerciseQuestion();
}

function showKotobaExerciseQuestion() {
  const words = getKotobaWords(kotobaChapter);
  if (kotobaExerciseIndex >= 10) {
    document.getElementById("app").innerHTML = `<div class="page-heading"><div><h1>Hasil Latihan Kotoba Bab ${kotobaChapter+1}</h1><p>Latihan kosakata selesai. Kamu menjawab ${kotobaExerciseScore} dari 10 soal dengan benar.</p></div></div><div class="panel" style="text-align:center;padding:40px"><h2>${kotobaExerciseScore} / 10 benar</h2><p style="color:var(--muted)">Nilai: ${kotobaExerciseScore*10}%</p><button class="primary-btn" id="retryKotobaExercise">Ulangi latihan</button></div>`;
    document.getElementById("retryKotobaExercise").onclick = renderKotobaExercise;
    return;
  }
  let wordIndex=kotobaExerciseIndex%words.length;
  let w=words[wordIndex];
  const type=kotobaExerciseIndex%5;
  if(type===4){
    const exampleIndex=words.findIndex((item,index)=>index>=wordIndex&&item[5]&&item[7]);
    const wrappedIndex=exampleIndex<0?words.findIndex(item=>item[5]&&item[7]):exampleIndex;
    if(wrappedIndex>=0){wordIndex=wrappedIndex;w=words[wordIndex];}
  }
  let availableType=type===4&&(!w[5]||!w[7])?3:type;
  const kinds=["Arti kosakata","Pilih kosakata Jepang","Arti kanji","Bacaan hiragana","Terjemahan kalimat"];
  const makeOptions=(correct,pool)=>{
    const normalizeLabel=label=>String(label||"").replace(/\s+/gu," ").trim().toLocaleLowerCase();
    const seen=new Set([normalizeLabel(correct.label)]);
    const distinct=pool.filter(item=>{
      if(!item||!item.value||item.value===correct.value)return false;
      const label=normalizeLabel(item.label);
      if(!label||seen.has(label))return false;
      seen.add(label);
      return true;
    });
    const shuffled=distinct.sort(()=>Math.random()-0.5).slice(0,3);
    return [correct,...shuffled].sort(()=>Math.random()-0.5);
  };
  const buildQuestion=questionType=>{
    let correct;
    let pool;
    let prompt;
    if(questionType===0||questionType===2){
      correct={value:`meaning:${wordIndex}`,label:w[3]};
      pool=words.map((item,index)=>({value:`meaning:${index}`,label:item[3]}));
      prompt=questionType===0
        ?`Apa arti kosakata berikut? <span class="japanese">${w[0]}</span> <small>(${w[1]})</small>`
        :`Pilih arti yang tepat untuk kanji/kosakata <span class="japanese">${w[0]}</span>.`;
    }else if(questionType===1){
      correct={value:`word:${wordIndex}`,label:`${w[0]}（${w[1]}）`};
      pool=words.map((item,index)=>({value:`word:${index}`,label:`${item[0]}（${item[1]}）`}));
      prompt=`Kosakata Jepang manakah yang berarti “${w[3]}”?`;
    }else if(questionType===3){
      correct={value:`reading:${wordIndex}`,label:w[1]};
      pool=words.map((item,index)=>({value:`reading:${index}`,label:item[1]}));
      prompt=`Pilih bacaan Hiragana yang benar untuk <span class="japanese">${w[0]}</span> (“${w[3]}”).`;
    }else{
      correct={value:`translation:${wordIndex}`,label:w[7]};
      pool=words.map((item,index)=>({value:`translation:${index}`,label:item[7]})).filter(item=>item.label);
      prompt=`Apa arti kalimat berikut dalam Bahasa Indonesia?<br><span class="japanese">${w[5]}</span>`;
    }
    const options=makeOptions(correct,pool);
    return {type:questionType,prompt,options,correctValue:correct.value};
  };
  const candidates=[availableType,...[3,1,0,2].filter(candidate=>candidate!==availableType)]
    .map(buildQuestion);
  let question=candidates.find(candidate=>candidate.options.length===4);
  if(!question)question=candidates.reduce((best,candidate)=>candidate.options.length>best.options.length?candidate:best);
  availableType=question.type;
  const {prompt,options}=question;
  currentKotobaQuestion={word:w,correctValue:question.correctValue,type:availableType};
  if(options.length<2||!options.some(option=>option.value===currentKotobaQuestion.correctValue)){
    document.getElementById("app").innerHTML=`<div class="page-heading"><div><h1>Latihan Kotoba Bab ${kotobaChapter+1}</h1><p>Belum cukup data untuk membuat pilihan jawaban yang masuk akal.</p></div><button class="secondary-btn" id="backToKotoba">← Kembali</button></div>`;
    document.getElementById("backToKotoba").onclick=()=>renderKotobaChapter(kotobaChapter);
    return;
  }
  document.getElementById("app").innerHTML = `
    <div class="page-heading"><div><h1>Latihan Kotoba Bab ${kotobaChapter+1}</h1><p>Soal ${kotobaExerciseIndex+1} dari 10 · ${kinds[availableType]}</p></div><button class="secondary-btn" id="backToKotoba">← Kembali</button></div>
    <div class="quiz-card"><p class="question-instruction">Pilih satu jawaban yang paling tepat.</p><h2>${prompt}</h2>
      <div class="quiz-options">${options.map((option,index)=>`<button class="quiz-option kotoba-option" data-kotoba-answer="${option.value}"><span class="answer-letter">${String.fromCharCode(65+index)}</span><span>${option.label}</span></button>`).join("")}</div>
      <div id="kotobaExerciseResult"></div></div>`;
  document.getElementById("backToKotoba").onclick = () => renderKotobaChapter(kotobaChapter);
}

function renderConjugation() {
  const examples=["食べます","飲みます","行きます","書きます","話します","待ちます","買います","帰ります","起きます","寝ます","勉強します","来ます"];
  document.getElementById("app").innerHTML=`<div class="page-heading"><div><h1>Konjugasi Kata Kerja</h1><p>Contoh perubahan bentuk untuk tiga kelompok kata kerja.</p></div></div>
  <div class="filter-bar"><input id="verbSearch" value="食べます" placeholder="Masukkan bentuk kamus atau ます, mis. 飲みます"><button class="primary-btn" id="verbBtn">Cari</button></div>
  <div class="panel" style="margin-bottom:14px"><div class="panel-head"><h2>Contoh kata kerja</h2><span style="color:var(--muted);font-size:12px">${examples.length} pilihan</span></div><div class="verb-presets">${examples.map(v=>`<button class="chapter-chip" data-verb-preset="${v}">${v}</button>`).join("")}</div></div>
  <p style="color:var(--muted)">Pencarian mengenali contoh kata kerja umum dan menerapkan aturan konjugasi berdasarkan kelompok. Kata kerja tidak beraturan atau pengecualian dapat ditinjau sebelum dihafalkan.</p>
  <div id="verbResult"></div>`;
  document.getElementById("verbBtn").onclick=()=>showVerb(document.getElementById("verbSearch").value.trim());
  document.getElementById("verbSearch").onkeydown=e=>{if(e.key==="Enter")showVerb(e.target.value.trim())};
  document.querySelectorAll("[data-verb-preset]").forEach(button=>button.onclick=()=>{document.getElementById("verbSearch").value=button.dataset.verbPreset;showVerb(button.dataset.verbPreset);});
  showVerb("食べます");
}
const godanRows={う:"わ",く:"か",ぐ:"が",す:"さ",つ:"た",ぬ:"な",ぶ:"ば",む:"ま",る:"ら"};
const godanExceptions=new Set(["帰る","入る","走る","知る","切る","要る","滑る","減る","喋る","握る"]);
const verbMeaningHints={食べる:"makan",飲む:"minum",行く:"pergi",来る:"datang",する:"melakukan",見る:"melihat/menonton",読む:"membaca",書く:"menulis",話す:"berbicara",買う:"membeli",待つ:"menunggu",帰る:"pulang",起きる:"bangun",寝る:"tidur",勉強する:"belajar"};
const ichidanStemEndings=new Set("いきぎしじちぢにひびぴみりえけげせぜてでねへべぺめれ".split(""));
const masuDictionaryOverrides={"話します":"話す","出します":"出す","消します":"消す","押します":"押す","貸します":"貸す","直します":"直す","申します":"申す","返します":"返す"};

function normalizeVerb(input){
  let value=input.replace(/\s+/g,"");
  if(value.endsWith("ました")) value=value.slice(0,-3)+"ます";
  if(value.endsWith("ません")) value=value.slice(0,-3)+"ます";
  if(value==="来ます")return "来る";
  if(value==="あります")return "ある";
  if(value==="います")return "いる";
  if(value.endsWith("ます")){
    if(value==="します")return "する";
    if(value==="きます")return "来る";
    if(masuDictionaryOverrides[value])return masuDictionaryOverrides[value];
    const stem=value.slice(0,-2);
    if(value.endsWith("します"))return value.slice(0,-3)+"する";
    if(["食べます","見ます","起きます","寝ます","います","借ります","浴びます","できます"].includes(value))return stem+"る";
    const endingToU={い:"う",き:"く",ぎ:"ぐ",し:"す",ち:"つ",に:"ぬ",び:"ぶ",み:"む",り:"る"};
    const last=stem.slice(-1);
    if(last==="え"||"けげせぜてでねへべぺめれ".includes(last))return stem+"る";
    if(!endingToU[last])throw new Error("Bentuk kata kerja belum dikenali.");
    const base=stem.slice(0,-1)+endingToU[last];
    if(godanExceptions.has(base))return base;
    return base;
  }
  if(value.endsWith("でした")||value.endsWith("ませんでした"))throw new Error("Masukkan bentuk kamus atau bentuk ます.");
  if(value==="来ます")return "来る";
  if(value.endsWith("する"))return value;
  if(value.endsWith("くる"))return value.slice(0,-2)+"来る";
  if(!/[うくぐすつぬぶむる]$/.test(value))throw new Error("Kata kerja tidak dikenali. Masukkan bentuk kamus atau ます.");
  return value;
}

function conjugateVerb(input){
  const dict=normalizeVerb(input);
  if(dict==="する"||dict.endsWith("する")){
    const stem=dict.slice(0,-2);
    return {dict,group:"Kelompok III (不規則)",masu:stem+"します",nai:stem+"しない",te:stem+"して",ta:stem+"した",potential:stem+"できる",volitional:stem+"しよう",imperative:stem+"しろ",negativeCommand:stem+"するな",passive:stem+"される",causative:stem+"させる",meaning:verbMeaningHints[dict]||"melakukan"};
  }
  if(dict==="来る"||dict.endsWith("来る")){
    const stem=dict.slice(0,-2);
    return {dict,group:"Kelompok III (不規則)",masu:stem+"来ます",nai:stem+"来ない",te:stem+"来て",ta:stem+"来た",potential:stem+"来られる",volitional:stem+"来よう",imperative:stem+"来い",negativeCommand:stem+"来るな",passive:stem+"来られる",causative:stem+"来させる",meaning:"datang"};
  }
  if(dict==="ある")return {dict,group:"Kelompok I (khusus)",masu:"あります",nai:"ない",te:"あって",ta:"あった",potential:"あり得る",volitional:"あろう",imperative:"あれ",negativeCommand:"あるな",passive:"—",causative:"—",meaning:"ada (benda)"};
  const ending=dict.slice(-1);
  const stem=dict.slice(0,-1);
  const isIchidan=ending==="る"&&!godanExceptions.has(dict)&&ichidanStemEndings.has(stem.slice(-1));
  if(isIchidan){
    return {dict,group:"Kelompok II (一段)",masu:stem+"ます",nai:stem+"ない",te:stem+"て",ta:stem+"た",potential:stem+"られる",volitional:stem+"よう",imperative:stem+"ろ",negativeCommand:dict+"な",passive:stem+"られる",causative:stem+"させる",meaning:verbMeaningHints[dict]||"—"};
  }
  const row=godanRows[ending];
  if(!row)throw new Error("Akhiran kata kerja tidak dikenali.");
  const teTa={う:["って","った"],つ:["って","った"],る:["って","った"],む:["んで","んだ"],ぶ:["んで","んだ"],ぬ:["んで","んだ"],く:["いて","いた"],ぐ:["いで","いだ"],す:["して","した"]};
  const te= dict==="行く"?"行って":stem+teTa[ending][0];
  const ta= dict==="行く"?"行った":stem+teTa[ending][1];
  return {dict,group:"Kelompok I (五段)",masu:stem+({う:"い",く:"き",ぐ:"ぎ",す:"し",つ:"ち",ぬ:"に",ぶ:"び",む:"み",る:"り"}[ending])+"ます",nai:stem+row+"ない",te,ta,potential:stem+({う:"え",く:"け",ぐ:"げ",す:"せ",つ:"て",ぬ:"ね",ぶ:"べ",む:"め",る:"れ"}[ending])+"る",volitional:stem+({う:"お",く:"こ",ぐ:"ご",す:"そ",つ:"と",ぬ:"の",ぶ:"ぼ",む:"も",る:"ろ"}[ending])+"う",imperative:stem+({う:"え",く:"け",ぐ:"げ",す:"せ",つ:"て",ぬ:"ね",ぶ:"べ",む:"め",る:"れ"}[ending]),negativeCommand:dict+"な",passive:stem+row+"れる",causative:stem+row+"せる",meaning:verbMeaningHints[dict]||"—"};
}

function showVerb(v){
  let forms;
  try { forms=conjugateVerb(v); }
  catch(error){document.getElementById("verbResult").innerHTML=`<div class="explanation">${error.message}</div>`;return;}
  document.getElementById("verbResult").innerHTML=`<div class="pattern"><h3>${forms.dict} — ${forms.meaning}</h3><p>Kelompok: <strong>${forms.group}</strong></p><table class="progress-table"><thead><tr><th>Bentuk</th><th>Konjugasi</th><th>Catatan</th></tr></thead><tbody>${Object.entries({Masu:forms.masu,"Bentuk kamus":forms.dict,Nai:forms.nai,Te:forms.te,Ta:forms.ta,Potensial:forms.potential,Volitional:forms.volitional,Perintah:forms.imperative,"Larangan":forms.negativeCommand,Pasif:forms.passive,Kausatif:forms.causative}).map(([k,value])=>`<tr><td><strong>${k}</strong></td><td style="font-family:'Noto Sans JP';font-size:17px">${value}</td><td>${k==="Te"?"Menghubungkan tindakan atau membentuk permintaan/izin.":k==="Nai"?"Bentuk negatif biasa.":k==="Potensial"?"Menyatakan kemampuan; ichidan dapat memakai bentuk alternatif yang lebih pendek dalam percakapan.":"Ikuti konteks dan tingkat kesopanan yang sesuai."}</td></tr>`).join("")}</tbody></table><div class="explanation"><strong>Catatan:</strong> Bentuk potensial 来る dan pasif ichidan memiliki bentuk sama secara permukaan; arti ditentukan konteks. Pengecualian godan berakhiran る disimpan sebagai daftar umum.</div></div>`;
}

const quizSets=[
 {q:"「私は学生です」の partikel は berfungsi sebagai apa?",opts:["Objek","Topik","Tempat","Tujuan"],answer:1,why:"は menandai topik atau hal yang dibicarakan."},
 {q:"Bentuk ～てください digunakan untuk?",opts:["Larangan","Permintaan","Kemungkinan","Pengalaman"],answer:1,why:"～てください adalah permintaan sopan untuk melakukan sesuatu."},
 {q:"Kalimat mana yang menyatakan izin?",opts:["ここで食べてはいけません","ここで食べてもいいです","ここで食べませんか","ここで食べます"],answer:1,why:"～てもいいです menyatakan bahwa sesuatu diperbolehkan."},
 {q:"Pilihan partikel yang tepat: 日本___行きます",opts:["を","が","へ","と"],answer:2,why:"へ atau に dapat digunakan untuk arah; pilihan yang paling umum di sini adalah へ."},
 {q:"Bentuk te dari 飲む adalah?",opts:["飲みて","飲んて","飲んで","飲むて"],answer:2,why:"飲む adalah godan berakhiran む, sehingga bentuk te menjadi ～んで."},
 {q:"Partikel yang menandai tempat berlangsungnya aktivitas adalah?",opts:["に","で","を","の"],answer:1,why:"で menandai tempat suatu kegiatan dilakukan: 図書館で勉強します。"},
 {q:"Bentuk nai dari 食べる adalah?",opts:["食べない","食ばない","食べませんる","食べなく"],answer:0,why:"Kata kerja ichidan menghapus る dan menambahkan ない."},
 {q:"Pilih kalimat yang berarti 'Ada kucing di kamar'.",opts:["部屋に猫があります","部屋に猫がいます","部屋で猫をいます","部屋は猫です"],answer:1,why:"います dipakai untuk makhluk hidup, dengan lokasi + に dan subjek + が."},
 {q:"Arti ～たことがあります adalah?",opts:["Sedang melakukan","Pernah mengalami","Harus melakukan","Boleh melakukan"],answer:1,why:"Pola ini menyatakan pengalaman yang pernah terjadi."},
 {q:"Kalimat yang benar untuk 'Saya pergi dengan bus' adalah?",opts:["バスに行きます","バスを行きます","バスで行きます","バスが行きます"],answer:2,why:"で menandai sarana transportasi."},
 {q:"Bentuk kamus dari 読みます adalah?",opts:["読む","読る","読ます","読いて"],answer:0,why:"Godan berakhiran みます kembali ke bunyi u: 読む."},
 {q:"Fungsi も dalam 私も学生です adalah?",opts:["Tetapi","Juga","Dari","Hanya"],answer:1,why:"も menggantikan penanda topik untuk menambahkan makna 'juga'."},
 {q:"Pilih ungkapan yang benar untuk meminta seseorang menunggu.",opts:["待ってください","待ってもいいです","待たないでください","待ちたいです"],answer:0,why:"Vてください adalah permintaan sopan: 待つ → 待ってください."},
 {q:"Kata sifat-na yang benar sebelum kata benda menggunakan bentuk?",opts:["静かな町","静かい町","静か町","静かに町"],answer:0,why:"Kata sifat-na memakai な sebelum kata benda."},
 {q:"Arti から dalam 九時から adalah?",opts:["Sampai","Dari/mulai","Dengan","Karena itu"],answer:1,why:"から menunjukkan titik awal waktu atau tempat."},
 {q:"Partikel を dalam 水を飲みます menandai?",opts:["Topik","Tujuan","Objek langsung","Tempat aktivitas"],answer:2,why:"を menandai objek langsung dari kata kerja 飲みます."},
 {q:"Bentuk lampau sopan dari 行きます adalah?",opts:["行きました","行きますた","行ったです","行くました"],answer:0,why:"Bentuk lampau sopan kata kerja ます memakai akhiran ました."},
 ...[
  ["Kotoba","Apa arti 学校 (がっこう)?",["Rumah sakit","Sekolah","Perpustakaan","Kantor"],1,"学校 berarti sekolah."],
  ["Kotoba","Apa arti 病院 (びょういん)?",["Rumah sakit","Bank","Stasiun","Kedutaan"],0,"病院 berarti rumah sakit."],
  ["Kotoba","Kata Jepang untuk 'perpustakaan' adalah?",["図書館","郵便局","食堂","教室"],0,"図書館 (としょかん) berarti perpustakaan."],
  ["Kotoba","Apa arti 友達 (ともだち)?",["Keluarga","Teman","Guru","Tetangga"],1,"友達 berarti teman."],
  ["Kotoba","Kata Jepang untuk 'negara' adalah?",["国","町","村","島"],0,"国 (くに) berarti negara."],
  ["Kotoba","Apa arti 来週 (らいしゅう)?",["Minggu lalu","Minggu ini","Minggu depan","Setiap minggu"],2,"来週 berarti minggu depan."],
  ["Bunpou","Pilih bentuk yang benar: kata sifat-i 暑い dalam bentuk negatif sopan.",["暑くないです","暑いではありません","暑くありませんです","暑いじゃないです"],0,"Untuk bentuk negatif kata sifat-i, ganti い dengan くないです."],
  ["Bunpou","Pola ～たことがあります digunakan untuk menyatakan?",["Rencana","Pengalaman pernah melakukan","Kewajiban","Larangan"],1,"Pola ini menyatakan pengalaman yang pernah terjadi."],
  ["Bunpou","Bentuk kamus + ことができます menyatakan?",["Kemampuan","Sebab","Larangan","Perbandingan"],0,"V辞書形 + ことができます berarti dapat melakukan sesuatu."],
  ["Bunpou","Lengkapi: 日本語を勉強し___から、テレビを見ます。",["て","た","ない","ます"],0,"Vてから menyatakan urutan: setelah belajar bahasa Jepang, menonton televisi."],
  ["Bunpou","Pola ～ながら menghubungkan tindakan yang bagaimana?",["Terjadi bersamaan oleh pelaku yang sama","Saling bertentangan","Terjadi berurutan pada hari berbeda","Menjadi alasan"],0,"Vます-stem + ながら menyatakan dua tindakan bersamaan dengan subjek yang sama."],
  ["Bunpou","Bentuk ～そうです yang mengikuti kalimat biasa biasanya berarti?",["Menurut kabar","Kelihatannya","Harus","Meskipun"],0,"普通形 + そうです menyampaikan informasi yang didengar; bentuknya berbeda dari kata sifat + そうです."],
  ["Partikel","Partikel untuk menandai tujuan waktu tertentu, seperti pukul enam, adalah?",["を","に","で","と"],1,"に menandai waktu tertentu: 六時に起きます."],
  ["Partikel","Partikel untuk alat transportasi pada バス___行きます adalah?",["を","に","で","が"],2,"で menandai sarana: バスで行きます."],
  ["Partikel","Pilih partikel untuk lokasi keberadaan: 机の上___本があります。",["で","を","に","へ"],2,"に menandai lokasi keberadaan benda."],
  ["Partikel","Dalam 友達と映画を見ます, と berarti?",["Dari","Bersama/dengan","Sampai","Tetapi"],1,"と menandai teman atau pihak yang melakukan kegiatan bersama."],
  ["Partikel","Pilih: 私___学生です。妹も学生です。",["は","を","で","へ"],0,"は menandai topik: saya adalah pelajar."],
  ["Partikel","Partikel まで pada 五時まで bekerja menandai?",["Titik awal","Batas akhir","Alat","Pelaku"],1,"まで menandai batas akhir waktu atau tempat."],
  ["Konjugasi","Bentuk て dari 書く adalah?",["書いて","書きて","書んで","書いてる"],0,"Kata kerja godan berakhiran く menjadi いて, dengan pengecualian 行く."],
  ["Konjugasi","Bentuk negatif biasa dari 見る adalah?",["見ない","見らない","見ませんる","見なく"],0,"見る adalah ichidan: buang る dan tambah ない."],
  ["Konjugasi","Bentuk lampau biasa dari 話す adalah?",["話した","話って","話いた","話んだ"],0,"Godan berakhiran す menjadi して pada bentuk て dan した pada bentuk lampau."],
  ["Konjugasi","Bentuk ます dari 遊ぶ adalah?",["遊びます","遊ばます","遊べます","遊んます"],0,"Godan berakhiran ぶ berubah ke baris い: 遊びます."],
  ["Konjugasi","Bentuk kamus dari 起きます adalah?",["起きる","起く","起きす","起きまする"],0,"起きます adalah ichidan dan bentuk kamusnya 起きる."],
  ["Konjugasi","Bentuk て dari 行く yang benar adalah?",["行いて","行って","行んで","行きて"],1,"行く adalah pengecualian: bentuk て dan た-nya 行って・行った."],
  ["Kanji","Kanji 日 pada 日本 biasanya dibaca?",["にち / に / ひ (bergantung kata)","ほん","じん","がく"],0,"日 memiliki beberapa bacaan; misalnya にほん dalam 日本 dan ひ untuk matahari/hari."],
  ["Kanji","Kanji 学 bermakna?",["Belajar","Air","Pintu","Kecil"],0,"学 bermakna belajar, seperti 学生 dan 学校."],
  ["Kanji","Kanji 駅 berarti?",["Bandara","Stasiun","Kapal","Toko"],1,"駅 berarti stasiun."],
  ["Kanji","Bacaan kun-yomi umum untuk 山 adalah?",["やま","かわ","た","しま"],0,"山 dibaca やま sebagai kata mandiri, misalnya 富士山 dibaca ふじさん."],
  ["Kanji","Gabungan 日本語 berarti?",["Bahasa Jepang","Orang Jepang","Hari Minggu","Buku Jepang"],0,"日本語 dibaca にほんご dan berarti bahasa Jepang."],
  ["Kanji","Kanji 水 berarti?",["Api","Air","Tanah","Pohon"],1,"水 berarti air; bacaan mandirinya みず."],
  ["Kotoba","Apa arti 図書館 (としょかん)?",["Museum","Perpustakaan","Kantor pos","Kantor"],1,"図書館 berarti perpustakaan."],
  ["Kotoba","Apa arti 住所 (じゅうしょ)?",["Alamat","Nomor telepon","Nama","Usia"],0,"住所 berarti alamat."],
  ["Kotoba","Kata Jepang untuk 'hujan' adalah?",["雪","風","雨","雲"],2,"雨 dibaca あめ dan berarti hujan."],
  ["Kotoba","Apa arti 料理 (りょうり)?",["Perjalanan","Masakan/memasak","Pekerjaan","Pelajaran"],1,"料理 berarti masakan atau kegiatan memasak."],
  ["Bunpou","Partikel を pada NをVます menandai?",["Topik","Objek langsung","Tempat keberadaan","Alat"],1,"を menandai objek langsung dari kata kerja transitif."],
  ["Bunpou","Bentuk な sebelum kata benda dipakai oleh?",["Kata sifat-i","Kata sifat-na","Kata kerja godan","Kata keterangan waktu"],1,"Kata sifat-na memakai な ketika menerangkan kata benda, misalnya 静かな町."],
  ["Bunpou","Pola ～なければなりません menyatakan?",["Izin","Pengalaman","Kewajiban","Ajakan"],2,"～なければなりません berarti harus melakukan sesuatu."],
  ["Bunpou","Pola ～てはいけません menyatakan?",["Larangan","Keinginan","Perkiraan","Perbandingan"],0,"Vてはいけません melarang suatu tindakan."],
  ["Partikel","Partikel へ dalam 学校へ行きます menunjukkan?",["Objek","Arah tujuan","Tempat kegiatan","Pemilik"],1,"へ menandai arah perpindahan menuju sekolah."],
  ["Partikel","Partikel の dalam 私の本 menunjukkan?",["Alasan","Kepemilikan/hubungan","Objek","Batas waktu"],1,"私の本 berarti buku milik saya."],
  ["Partikel","Dalam りんごやバナナなど, や menandai?",["Daftar contoh tidak lengkap","Daftar lengkap","Tempat","Waktu"],0,"や menyebut sebagian contoh dan mengisyaratkan ada contoh lain."],
  ["Partikel","何時から何時まで menandai rentang apa?",["Pelaku","Alat","Waktu mulai sampai selesai","Pilihan"],2,"から menandai awal dan まで menandai akhir rentang."],
  ["Konjugasi","Bentuk て dari 買う adalah?",["買いて","買って","買んで","買て"],1,"Godan berakhiran う berubah menjadi って pada bentuk て."],
  ["Konjugasi","Bentuk nai dari 読む adalah?",["読まない","読みない","読ばない","読めない"],0,"Godan berakhiran む berpindah ke baris あ: 読まない."],
  ["Konjugasi","Bentuk ます dari 待つ adalah?",["待ちます","待つます","待たます","待ってます"],0,"Godan berakhiran つ berpindah ke baris い: 待ちます."],
  ["Konjugasi","Bentuk potensial dari 食べる adalah?",["食べられる","食べれるる","食ばれる","食べさせる"],0,"Bentuk potensial ichidan yang lengkap adalah 食べられる."],
  ["Kanji","Kanji 川 berarti?",["Sungai","Gunung","Sawah","Pohon"],0,"川 berarti sungai dan lazim dibaca かわ."],
  ["Kanji","Kanji 先 dalam 先生 memiliki arti dasar berkaitan dengan?",["Sebelumnya/lebih dahulu","Besar","Kecil","Membeli"],0,"先生 dibaca せんせい; 先 memiliki makna lebih dahulu atau sebelumnya."],
  ["Kanji","Kanji 電 pada 電車 dan 電話 berkaitan dengan?",["Air","Listrik","Api","Buku"],1,"電 berkaitan dengan listrik; 電車 adalah kereta listrik dan 電話 adalah telepon."],
  ["Kanji","Kanji 木 berarti?",["Pohon","Bulan","Api","Buku"],0,"木 berarti pohon, dibaca き sebagai kata mandiri."]
 ].map(([category,q,opts,answer,why])=>({category,q,opts,answer,why}))
];
let activeQuizSets=quizSets;
let activeQuizTitle="Kuis Bunpou";

function renderQuiz() {
  activeQuizSets=quizSets;
  activeQuizTitle="Kuis Campuran";
  quizIndex=0;quizScore=0;quizAnswers=[];
  showQuiz();
}
function showQuiz(){
  if(quizIndex>=activeQuizSets.length){
    const pct=Math.round(quizScore/activeQuizSets.length*100);state.quizHistory.push(pct);saveState();
    document.getElementById("app").innerHTML=`<div class="page-heading"><div><h1>Hasil ${activeQuizTitle}</h1><p>Skor tersimpan ke riwayat belajar.</p></div></div><div class="panel" style="text-align:center;padding:50px"><div class="brand-mark" style="margin:auto;width:64px;height:64px;font-size:25px">${pct}%</div><h2>${quizScore} dari ${activeQuizSets.length} benar</h2><p style="color:var(--muted)">Ulangi atau pilih latihan lain untuk memperkuat pemahaman.</p><button class="primary-btn" id="retryQuiz">Ulangi</button><button class="secondary-btn" id="backExercise" style="margin-left:8px">Pilih Latihan</button></div>`;
    document.getElementById("retryQuiz").onclick=()=>activeQuizTitle==="Kuis Campuran"?renderQuiz():activeQuizTitle==="Latihan Campuran"?startExerciseQuiz(quizSets,"Latihan Campuran"):renderExerciseCategory(activeQuizTitle.replace("Latihan ",""));
    document.getElementById("backExercise").onclick=renderExercise;return;
  }
  const q=activeQuizSets[quizIndex];
  document.getElementById("app").innerHTML=`<div class="page-heading"><div><h1>${activeQuizTitle}</h1><p>Soal ${quizIndex+1} dari ${activeQuizSets.length}${q.category?` · ${q.category}`:""}</p></div><button class="secondary-btn" id="exitQuiz">Keluar</button></div><div class="quiz-card"><h2>${q.q}</h2><div class="quiz-options">${q.opts.map((o,i)=>`<button class="quiz-option" data-option="${i}">${String.fromCharCode(65+i)}. ${o}</button>`).join("")}</div><div id="quizExplanation"></div><div class="quiz-footer"><span>Skor: ${quizScore}</span><button class="primary-btn" id="nextQuiz" disabled>Soal Berikutnya</button></div></div>`;
  document.querySelectorAll(".quiz-option").forEach(btn=>btn.onclick=()=>answerQuiz(+btn.dataset.option));
  document.getElementById("exitQuiz").onclick=renderExercise;
  document.getElementById("nextQuiz").onclick=()=>{quizIndex++;showQuiz();}
}
function answerQuiz(ans){
  const q=activeQuizSets[quizIndex];
  document.querySelectorAll(".quiz-option").forEach((b,i)=>{b.disabled=true;if(i===q.answer)b.classList.add("correct");if(i===ans&&ans!==q.answer)b.classList.add("wrong")});
  if(ans===q.answer)quizScore++;
  quizAnswers.push(ans===q.answer);
  document.getElementById("quizExplanation").innerHTML=`<div class="explanation"><strong>${ans===q.answer?"Benar!":"Kurang tepat."}</strong> ${q.why}</div>`;
  document.getElementById("nextQuiz").disabled=false;
}

function renderProgress(){
  const learned=Object.values(state.kotobaStatus).filter(v=>v==="hafal").length;
  const avg=state.quizHistory.length?Math.round(state.quizHistory.reduce((a,b)=>a+b,0)/state.quizHistory.length):0;
  document.getElementById("app").innerHTML=`<div class="page-heading"><div><h1>Progress Belajar</h1><p>Pantau bab, kuis, kosakata, dan target mingguan.</p></div></div>
  <div class="stats-grid">${statCard("▤","Bab Selesai",state.completed.length,"/ 50 bab")}${statCard("☆","Materi Tersimpan",state.saved.length,"materi")}${statCard("✓","Rata-rata Kuis",`${avg}%`,`${state.quizHistory.length} percobaan`) }${statCard("語","Kosakata Hafal",learned,"ditandai hafal")}</div>
  <div class="panel" style="margin-bottom:16px"><div class="panel-head"><h2>Riwayat nilai kuis</h2></div>${state.quizHistory.length?`<div class="word-grid">${state.quizHistory.slice(-6).reverse().map((score,i)=>`<div class="word-card"><strong>${score}%</strong><span>Percobaan ${state.quizHistory.length-i}</span></div>`).join("")}</div>`:"<p style='color:var(--muted)'>Belum ada hasil kuis. Selesaikan kuis untuk melihat riwayat.</p>"}</div>
  <div class="panel"><table class="progress-table"><thead><tr><th>Bab</th><th>Materi</th><th>Kotoba</th><th>Status bab</th></tr></thead><tbody>${chapters.map((c,i)=>{const words=getKotobaWords(i);const known=words.filter(w=>state.kotobaStatus[`${i+1}:${w[2]}`]==="hafal").length;return `<tr><td>${i+1}</td><td>${c[0]}</td><td>${known} / ${words.length} hafal</td><td>${isCompleted(i)?'<span style="color:var(--green)">✓ Selesai</span>':'Belum dipelajari'}</td></tr>`}).join("")}</tbody></table></div>`;
}
function renderFavorites(){
  document.getElementById("app").innerHTML=`<div class="page-heading"><div><h1>Materi Tersimpan</h1><p>Kumpulan materi favorit Anda.</p></div></div>${state.saved.length?`<div class="lesson-grid">${state.saved.map(n=>lessonTile(n-1)).join("")}</div>`:`<div class="panel" style="text-align:center;padding:45px"><h2>Belum ada materi tersimpan</h2><p style="color:var(--muted)">Buka bab pembelajaran lalu pilih tombol Simpan Materi.</p><button class="primary-btn" data-page-go="lessons">Lihat Materi</button></div>`}`;
}
function renderKanji(){
  let activeLevel="N5";
  document.getElementById("app").innerHTML=`<div class="page-heading"><div><h1>Kanji JLPT</h1><p>Pilih tingkat untuk melihat kanji berdasarkan kategori N5 atau N4.</p></div></div><div class="filter-bar" role="group" aria-label="Pilih tingkat kanji"><button class="secondary-btn kanji-level active" data-kanji-level="N5" aria-pressed="true">N5 · 103 kanji</button><button class="secondary-btn kanji-level" data-kanji-level="N4" aria-pressed="false">N4 · 181 kanji</button></div><div class="panel" style="margin-bottom:14px"><p id="kanjiLevelInfo" style="margin:0 0 6px"></p><span style="color:var(--muted)">Bacaan On’yomi ditulis dengan katakana; Kun’yomi dengan hiragana.</span></div><div class="filter-bar"><input id="kanjiSearch" placeholder="Cari kanji, bacaan, romaji, arti, atau contoh..."></div><div class="word-grid" id="kanjiGrid"></div>`;
  const render=()=>{
    const kanji=activeLevel==="N4"?(window.KANJI_N4||[]):(window.KANJI_N5||[]);
    const q=document.getElementById("kanjiSearch").value.trim().toLocaleLowerCase();
    document.getElementById("kanjiLevelInfo").innerHTML=activeLevel==="N4"?`<strong>N4: ${kanji.length} kanji dalam daftar acuan ini.</strong> Pelajari juga kanji N5 sebagai dasar.`:`<strong>N5: ${kanji.length} kanji dalam daftar acuan ini.</strong>`;
    document.getElementById("kanjiGrid").innerHTML=kanji.filter(k=>k.join(" ").toLocaleLowerCase().includes(q)).map(k=>`<article class="word-card"><strong style="font-size:34px">${k[0]}</strong><span><b>Arti:</b> ${k[3]}</span><span><b>On'yomi:</b> ${k[1]||"—"}　<b>Kun'yomi:</b> ${k[2]||"—"}</span>${k[8]!==undefined?`<span><b>Coretan:</b> ${k[8]}</span><span><b>Contoh:</b> <span class="japanese">${k[4]}</span>（${k[5]}）</span><span><b>Romaji:</b> ${k[6]}</span><span><b>Arti contoh:</b> ${k[7]}</span>`:""}</article>`).join("")||"Kanji tidak ditemukan.";
  };
  document.querySelectorAll("[data-kanji-level]").forEach(button=>button.addEventListener("click",()=>{
    activeLevel=button.dataset.kanjiLevel;
    document.querySelectorAll("[data-kanji-level]").forEach(levelButton=>{
      const active=levelButton===button;
      levelButton.classList.toggle("active",active);
      levelButton.setAttribute("aria-pressed",String(active));
    });
    render();
  }));
  document.getElementById("kanjiSearch").oninput=render;render();
}
function renderParticles(){
  const particles=[
    ["は","wa","Menandai topik kalimat","私は学生です。","私=topik; は=penanda topik","Menandai topik, bukan objek."],
    ["が","ga","Menandai subjek atau fokus","田中さんが来ます。","田中さん=subjek baru","が menekankan subjek; は membandingkan/topik."],
    ["を","o","Menandai objek langsung","パンを食べます。","パン=objek; を=penanda objek","Tidak menyatakan arah."],
    ["に","ni","Waktu, tujuan, tempat keberadaan","六時に来ます。","六時=waktu kedatangan","Untuk arah tujuan gerak dapat dipakai へ."],
    ["で","de","Tempat kegiatan, alat, sarana","電車で行きます。","電車=alat","じょう・jalan tempat kegiatan, bukan letak."],
    ["へ","e","Arah pergerakan","駅へ行きます。","駅=arah","Lebih menekankan arah daripada titik tujuan."],
    ["と","to","Teman atau menyebut pasangan","友達と行きます。","友達=pasangan","Juga digunakan untuk pengandaian Ｓと hasil."],
    ["も","mo","Juga/seluruh pilihan","私も学生です。","も=penambahan","Bisa mengganti は/が/を."],
    ["の","no","Menjelaskan kepemilikan atau hubungan","田中さんの本です。","田中さん=penentu; 本=benda","Juga nominalisasi atau hubungan."],
    ["から","kara","Mulai atau sebab","九時から勉強します。","9時=titik awal","も untuk rentang dapat digunakan bersama."],
    ["まで","made","Batas akhir","五時まで働きます。","5時=batas akhir","Bersama から membentuk rentang."],
    ["より","yori","Perbandingan","東京は大阪より大きいです。","大阪=acuan lebih kecil","Pola NはNよりA."],
    ["や","ya","Menyebut beberapa contoh benda secara tidak lengkap","机の上に本やノートがあります。","本・ノート=contoh; masih mungkin ada benda lain","と biasanya memberi daftar lengkap; や memberi contoh."],
    ["か","ka","Membentuk pertanyaan atau pilihan","コーヒーかお茶をください。","コーヒーかお茶=pilihan","Di akhir kalimat menjadi penanda pertanyaan; di antara nomina berarti atau."],
    ["ね","ne","Meminta persetujuan atau berbagi informasi","今日は暑いですね。","Pembicara mengajak lawan bicara menyetujui","ね mencari kesepahaman; よ menyampaikan informasi baru."],
    ["よ","yo","Menekankan atau memberi informasi kepada lawan bicara","この店はおいしいですよ。","Pembicara memberi informasi","Jangan berlebihan dalam situasi resmi; ね lebih mengundang persetujuan."],
    ["だけ","dake","Hanya; sebatas jumlah atau pilihan","水だけ飲みました。","水=yang dibatasi","Berbeda dengan しか yang memerlukan predikat negatif."],
    ["しか","shika","Hanya; menekankan jumlah terbatas dengan bentuk negatif","千円しかありません。","千円=jumlah terbatas; ありません=negatif wajib","Tidak dapat dipakai dengan predikat positif untuk arti hanya."],
    ["でも","demo","Misalnya; atau untuk menawarkan pilihan ringan","お茶でも飲みませんか。","でも memberi contoh pilihan yang tidak membatasi","Bisa berarti tetapi jika menghubungkan dua kalimat."],
    ["など","nado","Dan sebagainya; menyebut contoh","りんごやバナナなどを買いました。","など menunjukkan contoh lain yang tidak disebut","Dapat mengikuti daftar atau nomina."],
    ["について","ni tsuite","Mengenai atau tentang suatu topik","日本の文化について話します。","日本の文化=topik pembicaraan","Lebih khusus menandai topik bahasan daripada の biasa."],
    ["によって","ni yotte","Bergantung pada; oleh; melalui (sesuai konteks)","国によって習慣が違います。","国=dasar variasi","Arti berubah menurut pola: penyebab, pelaku pasif, atau perbedaan."],
    ["として","to shite","Dalam kapasitas atau peran sebagai","教師として働いています。","教師=peran","Berbeda dari に: menandai peran, bukan tujuan atau waktu."],
    ["までに","made ni","Batas waktu sebelum atau paling lambat","金曜日までにレポートを出してください。","金曜日=batas akhir untuk menyelesaikan","まで menyatakan durasi sampai batas; までに menekankan tenggat."],
    ["ので","node","Menyatakan alasan dengan nuansa lebih halus","雨なので、出かけません。","雨=alasan; tidak pergi=hasil","Dibanding から, ので cenderung lebih halus dan objektif."],
    ["のに","noni","Meskipun; hasil berlawanan dengan dugaan","勉強したのに、試験に落ちました。","Belajar tetapi hasilnya tidak sesuai harapan","Menyatakan pertentangan; bukan penanda tujuan."],
    ["ば","ba","Menyatakan syarat umum atau hasil yang bergantung pada kondisi","時間があれば、手伝います。","Ada waktu=syarat","と cocok untuk hasil otomatis; たら lebih fleksibel untuk kondisi tertentu."],
    ["たら","tara","Syarat atau urutan setelah suatu keadaan terjadi","駅に着いたら、電話してください。","Setelah tiba di stasiun, teleponlah","Lebih fleksibel daripada と untuk permintaan dan rencana."],
    ["と","to","Menghubungkan syarat yang berakibat otomatis atau kebiasaan","春になると、花が咲きます。","Musim semi=syarat; bunga mekar=hasil alami","Hindari memakai と untuk perintah atau permintaan setelahnya."],
    ["ほど","hodo","Menunjukkan tingkat atau perbandingan","今日は昨日ほど寒くありません。","Tidak sedingin kemarin","Umum dalam pola negatif: tidak se… daripada/acuan."],
    ["ばかり","bakari","Baru saja atau terus-menerus hanya melakukan sesuatu","弟はゲームばかりしています。","ゲーム=hal yang terus dilakukan","Makna bergantung konteks; jangan disamakan dengan だけ yang netral."],
    ["については","ni tsuite wa","Menetapkan topik khusus untuk dibahas","この問題については、後で話します。","この問題=topik khusus","は memberi kontras atau penegasan pada topik."],
    ["って","tte","Bentuk percakapan untuk kutipan atau topik","田中さん、来ないって。","って mengutip kabar informal","Dalam tulisan formal gunakan と atau という."],
    ["かな","kana","Menyatakan pertanyaan atau keraguan pada diri sendiri","明日は晴れるかな。","Pembicara bertanya-tanya","Nuansa percakapan dan kasual; bukan pengganti ですか."],
    ["こそ","koso","Menekankan bahwa justru hal itu yang dimaksud","今年こそ日本へ行きたいです。","今年=penekanan 'tahun ini juga/justru tahun ini'","Lebih kuat daripada は atau も; sering menekankan tekad."]
  ];
  document.getElementById("app").innerHTML=`<div class="page-heading"><div><h1>Partikel & Ungkapan Tata Bahasa</h1><p>${particles.length} partikel dan ungkapan dengan fungsi, contoh, analisis, dan perbandingan.</p></div></div><div class="filter-bar"><input id="particleSearch" placeholder="Cari partikel, fungsi, atau contoh..."><select id="particleGroup"><option value="all">Semua topik</option><option value="dasar">Partikel dasar</option><option value="lanjutan">Partikel & pola lanjutan</option></select></div><div id="particleResults"></div>`;
  const render=()=>{const q=document.getElementById("particleSearch").value.toLowerCase();const group=document.getElementById("particleGroup").value;const filtered=particles.filter((p,i)=>(group==="all"||(group==="dasar"?i<12:i>=12))&&p.join(" ").toLowerCase().includes(q));document.getElementById("particleResults").innerHTML=filtered.map(p=>`<article class="pattern"><h3>～${p[0]}～</h3><div class="formula"><strong>Fungsi / rumus:</strong> ${p[2]} · Bacaan: ${p[1]}</div><div class="pattern-meta"><div><strong>Contoh</strong><span class="japanese">${p[3]}</span></div><div><strong>Analisis</strong>${p[4]}</div></div><div class="explanation"><strong>Perbedaan dan catatan:</strong> ${p[5]}</div></article>`).join("")||"<p>Tidak ditemukan.</p>";};
  document.getElementById("particleSearch").oninput=render;document.getElementById("particleGroup").onchange=render;render();
}

function renderAudit(){
  const cards=chapters.map((c,i)=>{
    const words=getKotobaWords(i);
    const kotoba=words.length;
    const katakana=words.filter(w=>/[ァ-ヶー]/u.test(w[0])).length;
    const bunpou=(bunpouCatalog[i]||[]).length;
    const kaiwa=Boolean(kaiwaCatalog[i]?.[0]&&kaiwaCatalog[i]?.[1]);
    return `<div class="audit-card"><strong>Bab ${i+1}</strong><span>${kotoba} kosakata pendamping (${katakana} Katakana)</span><span>${bunpou} pola Bunpou, ${bunpou} contoh Jepang</span><span>Kaiwa: ${kaiwa?"tersedia":"belum tersedia"}</span><span>Verifikasi sumber buku: belum dilakukan</span></div>`;
  }).join("");
  const totalWords=chapters.reduce((sum,_,i)=>sum+getKotobaWords(i).length,0);
  const totalPatterns=bunpouCatalog.reduce((sum,patterns)=>sum+patterns.length,0);
  const totalKaiwa=kaiwaCatalog.filter(entry=>entry?.[0]&&entry?.[1]).length;
  document.getElementById("app").innerHTML=`<div class="page-heading"><div><h1>Audit Materi 50 Bab</h1><p>Jumlah materi yang tersedia saat ini; audit ini tidak menyatakan kelengkapan resmi buku.</p></div></div><div class="source-note">Ringkasan kosakata dan contoh adalah materi pendamping orisinal, bukan transkripsi atau daftar lengkap resmi Minna no Nihongo. Setiap pola saat ini memiliki satu contoh Jepang; romaji dan terjemahan contoh per pola belum tersedia. Verifikasi terhadap edisi buku belum dilakukan.</div><div class="stats-grid"><div class="stat-card"><div class="stat-card-top"><span>Kotoba</span></div><strong>${totalWords}</strong><small>entri gabungan Bab 1–50</small></div><div class="stat-card"><div class="stat-card-top"><span>Bunpou</span></div><strong>${totalPatterns}</strong><small>pola dengan contoh Jepang</small></div><div class="stat-card"><div class="stat-card-top"><span>Kaiwa</span></div><strong>${totalKaiwa} / 50</strong><small>bab dengan dialog dan terjemahan</small></div><div class="stat-card"><div class="stat-card-top"><span>Kuis umum</span></div><strong>${quizSets.length}</strong><small>soal dalam bank kuis</small></div></div><div class="audit-grid">${cards}</div>`;
}

function renderDictionary(){
  document.getElementById("app").innerHTML=`<div class="page-heading"><div><h1>Kamus Jepang–Indonesia</h1><p>Kosakata dikelompokkan menurut bab dan dilengkapi kamus umum.</p></div></div><div class="filter-bar"><input id="dictSearch" placeholder="Cari Kanji, Kana, romaji, atau arti..."><select id="dictType"><option value="all">Semua jenis kata</option></select><select id="dictChapter" aria-label="Filter bab"><option value="all">Semua bab</option><option value="general">Kamus umum</option>${chapters.map((_,i)=>`<option value="${i}">Bab ${i+1}</option>`).join("")}</select><select id="dictScript" aria-label="Filter jenis tulisan"><option value="all">Semua tulisan</option><option value="katakana">Katakana</option><option value="hiragana">Hiragana saja</option><option value="kanji">Mengandung Kanji</option></select></div><p id="dictCount" style="color:var(--muted)"></p><div class="kotoba-table-wrap"><table class="kotoba-table"><thead><tr><th>No.</th><th>Kanji / Kana (kata Jepang)</th><th>Bacaan Hiragana</th><th>Romaji</th><th>Arti</th><th>Jenis</th></tr></thead><tbody id="dictResults"></tbody></table></div>`;
  const entries=getDictionaryEntries();
  const types=[...new Set(entries.map(e=>e.word[4]))].sort();
  document.getElementById("dictType").innerHTML+=types.map(t=>`<option>${t}</option>`).join("");
  const update=()=>{
    const q=document.getElementById("dictSearch").value.toLowerCase();
    const type=document.getElementById("dictType").value;
    const script=document.getElementById("dictScript").value;const chapter=document.getElementById("dictChapter").value;
    const filtered=entries.filter(e=>{
      const meaning=e.word[3].toLowerCase();
      const meaningMatch=q.includes(" ")?meaning.includes(q):meaning.split(/[^\p{L}\p{N}]+/u).some(token=>q.length>=4?token===q:token.startsWith(q));
      const searchMatch=e.word.slice(0,3).join(" ").toLowerCase().includes(q)||meaningMatch;
      const headword=e.word[0];
      const scriptMatch=script==="all"||(script==="katakana"?/[ァ-ヶー]/u.test(headword):script==="kanji"?/[\u3400-\u9fff]/u.test(headword):!/[ァ-ヶー\u3400-\u9fff]/u.test(headword)&&/[ぁ-ゖ]/u.test(headword));
      const chapterMatch=chapter==="all"||(chapter==="general"?e.chapter===null:e.chapter===Number(chapter));return (type==="all"||e.word[4]===type)&&chapterMatch&&scriptMatch&&searchMatch;
    });
    document.getElementById("dictCount").textContent=`Menampilkan ${filtered.length} dari ${entries.length} entri.`;
    document.getElementById("dictResults").innerHTML=filtered.map((e,n)=>`<tr data-dictionary-entry="${e.id}"><td>${n+1}</td><td class="jp-cell">${e.word[0]}</td><td>${e.word[1]}</td><td>${e.word[2]}</td><td>${e.word[3]}</td><td><span class="type-tag">${e.word[4]}</span></td></tr>`).join("")||`<tr><td colspan="6">Kata tidak ditemukan.</td></tr>`;
  };
  document.getElementById("dictSearch").oninput=update;document.getElementById("dictType").onchange=update;document.getElementById("dictScript").onchange=update;document.getElementById("dictChapter").onchange=update;
  document.getElementById("dictResults").onclick=e=>{const row=e.target.closest("[data-dictionary-entry]");if(row){const item=entries.find(x=>x.id===row.dataset.dictionaryEntry);if(item)showDictionaryDetail(item.word,item.chapter);}};
  update();
}

function getDictionaryEntries(){
  const items=[];
  chapters.forEach((_,chapter)=>getKotobaWords(chapter).forEach((word,index)=>items.push({id:`${chapter}:${index}`,chapter,word})));
  vocabulary.forEach((w,index)=>items.push({id:`extra:${index}`,chapter:null,word:[w[1],w[0],w[2],w[3],w[4],w[5],"",w[6],"","","",""]}));
  (window.KAMUS_DASAR||[]).forEach((item,index)=>{
    const [kanji,kana,romaji,meaning,type,example,exampleRomaji,translation]=item.split("|");
    items.push({id:`kamus:${index}`,chapter:null,word:[kanji,kana,romaji,meaning,type,example,exampleRomaji,translation,"","","",""]});
  });
  (window.KAMUS_KATAKANA||[]).forEach((item,index)=>{
    const [headword,kana,romaji,meaning,type,example,exampleRomaji,translation]=item.split("|");
    items.push({id:`katakana:${index}`,chapter:null,word:[headword,kana,romaji,meaning,type,example,exampleRomaji,translation,"","","",""]});
  });
  const chapterEntries=new Set(items.filter(e=>e.chapter!==null).map(e=>`${e.word[0]}|${e.word[1]}`));
  const seen=new Set();
  return items.filter(e=>{
    const wordKey=`${e.word[0]}|${e.word[1]}`;
    if(e.chapter===null&&chapterEntries.has(wordKey))return false;
    const key=`${e.chapter===null?"general":e.chapter}|${wordKey}`;
    if(seen.has(key))return false;
    seen.add(key);
    return true;
  });
}

function showDictionaryDetail(w,chapter){
  const existing=document.getElementById("kotobaModal");if(existing)existing.remove();
  document.body.insertAdjacentHTML("beforeend",`<div class="modal-backdrop" id="kotobaModal"><div class="modal"><div class="modal-head"><div><span class="type-tag">${w[4]}</span><h2>${w[0]}</h2></div><button class="modal-close" id="closeKotobaModal">×</button></div><div class="detail-grid"><div class="detail-item"><span>Hiragana</span><strong>${w[1]}</strong></div><div class="detail-item"><span>Romaji</span><strong>${w[2]}</strong></div><div class="detail-item"><span>Arti</span><strong>${w[3]}</strong></div><div class="detail-item"><span>Sumber materi</span><strong>${chapter===null?"Kamus umum":"Bab "+(chapter+1)+": "+chapterName(chapter)}</strong></div></div><div class="pattern"><h3>Contoh</h3><div class="example"><strong>${w[5]||"Contoh kalimat belum tersedia untuk entri ini."}</strong><span>Romaji: ${w[6]||"—"}</span><span>Terjemahan: ${w[7]||"—"}</span></div></div><div class="explanation">Data kamus pendamping ini bersifat orisinal, bukan daftar resmi seluruh kosakata Minna no Nihongo.</div></div></div>`);
  document.getElementById("closeKotobaModal").onclick=()=>document.getElementById("kotobaModal").remove();
  document.getElementById("kotobaModal").onclick=e=>{if(e.target.id==="kotobaModal")e.currentTarget.remove();};
}
const jftQuestionBank = [
  {section:"文字と語彙 · Kosakata",image:"camera",prompt:"この絵は何ですか。",options:["カメラ","時計","かさ","かばん"],answer:0,explanation:"Gambar menunjukkan kamera. カメラ dibaca kamera."},
  {section:"文字と語彙 · Kosakata",image:"umbrella",prompt:"雨の日に使うものはどれですか。",options:["かさ","つくえ","いす","ノート"],answer:0,explanation:"かさ berarti payung dan digunakan saat hujan."},
  {section:"会話と表現 · Percakapan",image:"gift",prompt:"友達からプレゼントをもらいました。何と言いますか。",options:["ありがとうございます。","いってきます。","いただきます。","おやすみなさい。"],answer:0,explanation:"Saat menerima hadiah, ucapkan ありがとうございます (terima kasih)."},
  {section:"会話と表現 · Percakapan",image:"cafe",prompt:"喫茶店でコーヒーを注文します。何と言いますか。",options:["コーヒーを一つお願いします。","コーヒーはどこですか。","コーヒーを飲みましたか。","コーヒーに行きます。"],answer:0,explanation:"お願いします dipakai untuk memesan dengan sopan."},
  {section:"聴解 · Choukai",image:"calendar",prompt:"Rapat besok mulai pukul berapa?",audio:"明日の会議は十時からです。九時ではありません。",answer:1,options:["Pukul 9","Pukul 10","Pukul 11","Tidak ada rapat"],explanation:"Pembicara mengatakan rapat mulai pukul sepuluh, bukan pukul sembilan."},
  {section:"聴解 · Choukai",image:"shopping",prompt:"Apa yang harus dibeli?",audio:"牛乳を二本とパンを一つ買ってください。",answer:2,options:["Dua roti dan satu susu","Satu susu dan dua roti","Dua susu dan satu roti","Satu susu dan satu roti"],explanation:"牛乳を二本 (dua susu) dan パンを一つ (satu roti)."},
  {section:"読解 · Membaca",image:"notice",prompt:"この店は何曜日に休みですか。",answer:1,options:["Senin","Rabu","Jumat","Minggu"],explanation:"Pengumuman menyatakan 水曜日休み: tutup hari Rabu."},
  {section:"読解 · Membaca",image:"train",prompt:"東京行きの電車は何時に出ますか。",answer:3,options:["Pukul 9.15","Pukul 9.50","Pukul 10.05","Pukul 10.15"],explanation:"Papan jadwal menunjukkan kereta tujuan 東京 berangkat pukul 10:15."}
];
const jftExtraQuestionBank = [
  ["文字と語彙 · Kosakata","book","この絵は何ですか。",["本","新聞","手帳","名刺"],0,"Gambar menunjukkan 本 (buku)."],
  ["文字と語彙 · Kosakata","bag","これは何ですか。",["かばん","かさ","くつ","とけい"],0,"Ini adalah かばん (tas)."],
  ["文字と語彙 · Kosakata","phone","この道具は何ですか。",["電話","カメラ","ラジオ","時計"],0,"Gambar menunjukkan 電話 (telepon)."],
  ["文字と語彙 · Kosakata","clock","この絵は何ですか。",["時計","車","電話","カメラ"],0,"Gambar menunjukkan 時計 (jam)."],
  ["文字と語彙 · Kosakata","hospital","ここはどこですか。",["病院","駅","銀行","郵便局"],0,"Bangunan dengan tanda palang merah adalah 病院 (rumah sakit)."],
  ["文字と語彙 · Kosakata","bus","これは何ですか。",["バス","電車","車","船"],0,"Ini adalah バス (bus)."],
  ["文字と語彙 · Kosakata","meal","これは何ですか。",["昼ご飯","朝ご飯","晩ご飯","お土産"],0,"Gambar menunjukkan 昼ご飯 (makan siang)."],
  ["文字と語彙 · Kosakata","car","駅まで何で行きますか。",["車","自転車","電車","飛行機"],0,"Kendaraan pada gambar adalah 車 (mobil)."],
  ["文字と語彙 · Kosakata","book","日本語で「language」は何ですか。",["語","国","人","名前"],0,"語 berarti bahasa; 日本語 adalah bahasa Jepang."],
  ["文字と語彙 · Kosakata","desk","これは何ですか。",["机","いす","窓","ドア"],0,"Ini adalah 机 (meja)."],
  ["文字と語彙 · Kosakata","notice","この表示は何を表していますか。",["休み","営業中","入口","出口"],0,"Papan bertuliskan 水曜日休み berarti tutup hari Rabu."],
  ["会話と表現 · Percakapan","cafe","飲み物を注文します。何と言いますか。",["水を一つお願いします。","水はどこですか。","水を飲みました。","水に行きます。"],0,"お願いします membuat permintaan atau pesanan terdengar sopan."],
  ["会話と表現 · Percakapan","shopping","値段を聞きたいです。何と言いますか。",["これはいくらですか。","これは何曜日ですか。","これは誰ですか。","これはどこですか。"],0,"いくらですか menanyakan harga."],
  ["会話と表現 · Percakapan","gift","友達がプレゼントをくれました。何と言いますか。",["ありがとう。","いってらっしゃい。","おかえりなさい。","お先にどうぞ。"],0,"ありがとう adalah ucapan terima kasih kepada teman."],
  ["会話と表現 · Percakapan","office","部屋に入る前に許可を聞きます。",["入ってもいいですか。","入ってはいけません。","入りたいです。","入りましたか。"],0,"～てもいいですか digunakan untuk meminta izin."],
  ["会話と表現 · Percakapan","cafe","友達を昼ご飯に誘います。",["一緒に昼ご飯を食べませんか。","昼ご飯を食べました。","昼ご飯は何時ですか。","昼ご飯を作ってください。"],0,"～ませんか dapat digunakan untuk mengajak seseorang."],
  ["会話と表現 · Percakapan","meal","食事を始める時、何と言いますか。",["いただきます。","ごちそうさまでした。","おやすみなさい。","ただいま。"],0,"いただきます diucapkan sebelum mulai makan."],
  ["会話と表現 · Percakapan","camera","写真を撮る許可を聞きます。",["写真を撮ってもいいですか。","写真を撮りました。","写真を見ませんか。","写真を買いましたか。"],0,"～てもいいですか meminta izin untuk mengambil foto."],
  ["会話と表現 · Percakapan","rain","約束に遅れました。何と言いますか。",["遅れてすみません。","おめでとうございます。","いらっしゃいませ。","いただきます。"],0,"すみません digunakan untuk meminta maaf karena terlambat."],
  ["会話と表現 · Percakapan","phone","相手の話が聞こえませんでした。何と言いますか。",["もう一度お願いします。","もう帰ります。","もう食べました。","もう大丈夫です。"],0,"もう一度お願いします meminta lawan bicara mengulangi."],
  ["会話と表現 · Percakapan","station","駅で友達に会いました。別れる時、何と言いますか。",["じゃ、また。","初めまして。","おめでとう。","いただきます。"],0,"じゃ、また adalah ungkapan santai saat berpisah."],
  ["会話と表現 · Percakapan","hospital","病院の受付で名前を言った後、何と言いますか。",["予約しています。","おなかがいっぱいです。","切符をください。","ごちそうさまでした。"],0,"予約しています berarti saya sudah membuat janji/reservasi."],
  ["聴解 · Choukai","bus","バスは何時に出ますか。",["8時","8時半","9時","9時半"],1,"Bus berangkat pukul 8.30。","バスは八時半に出ます。八時ではありません。"],
  ["聴解 · Choukai","calendar","約束は何曜日ですか。",["月曜日","火曜日","木曜日","金曜日"],2,"Janji temu berlangsung hari Kamis。","木曜日の午後三時に会いましょう。水曜日ではありません。"],
  ["聴解 · Choukai","cafe","客は何を注文しましたか。",["紅茶","コーヒー","水","ジュース"],1,"Pelanggan memesan kopi。","コーヒーを一つください。砂糖はいりません。"],
  ["聴解 · Choukai","shopping","牛乳をいくつ買いますか。",["一本","二本","三本","四本"],2,"Pembicara meminta membeli tiga botol susu。","牛乳を三本買ってください。パンは一つお願いします。"],
  ["聴解 · Choukai","office","明日、何を持って行きますか。",["パスポート","学生証","傘","切符"],1,"Besok yang perlu dibawa adalah kartu pelajar。","明日は学生証を持ってきてください。パスポートはいりません。"],
  ["聴解 · Choukai","train","電車は何番線から出ますか。",["一番線","二番線","三番線","四番線"],2,"Kereta berangkat dari jalur tiga。","東京行きは三番線から出ます。電車は十時十五分です。"],
  ["聴解 · Choukai","hospital","受付は何階ですか。",["一階","二階","三階","四階"],1,"Loket pendaftaran berada di lantai dua。","受付は二階です。エレベーターで上がってください。"],
  ["聴解 · Choukai","rain","明日の天気はどうですか。",["晴れ","雨","雪","くもり"],1,"Prakiraan mengatakan besok hujan。","明日は雨です。傘を持って行ってください。"],
  ["聴解 · Choukai","phone","田中さんは何時に電話しますか。",["4時","5時","6時","7時"],1,"Tanaka akan menelepon pukul lima。","田中さんは今、外出しています。五時ごろ電話します。"],
  ["聴解 · Choukai","notice","店は何時まで開いていますか。",["午後6時","午後7時","午後8時","午後9時"],2,"Toko buka sampai pukul delapan malam。","この店は午後八時までです。水曜日は休みです。"],
  ["読解 · Membaca","elevatorNotice","エレベーターが使えません。どこを使いますか。",["階段","エレベーター","入口","駐車場"],0,"Pemberitahuan menyatakan lift tidak dapat digunakan; gunakan tangga."],
  ["読解 · Membaca","messageTime","友達は何時に駅に来ますか。",["午後4時","午後5時","午後6時","午後7時"],2,"Pesan menyebutkan teman akan tiba di stasiun pukul enam."],
  ["読解 · Membaca","menu","カレーはいくらですか。",["500円","600円","700円","800円"],2,"Menu menunjukkan harga カレー adalah 700 yen."],
  ["読解 · Membaca","trashSchedule","びん・かんを出す日はいつですか。",["月曜日","火曜日","木曜日","金曜日"],1,"Jadwal sampah menyatakan botol dan kaleng dikeluarkan hari Selasa."],
  ["読解 · Membaca","work","仕事は何時に終わりますか。",["午後3時","午後4時","午後5時","午後6時"],2,"Jadwal kerja menunjukkan waktu selesai pukul lima sore."],
  ["読解 · Membaca","trainOsaka","大阪行きの電車は何時ですか。",["9:15","9:50","10:05","10:15"],1,"Papan jadwal menunjukkan kereta ke Osaka pukul 9.50."],
  ["読解 · Membaca","clinicNotice","病院は何曜日に休みですか。",["月曜日","水曜日","土曜日","日曜日"],3,"Pemberitahuan klinik menyatakan tutup hari Minggu."],
  ["読解 · Membaca","lostFound","見つかったかさはどこにありますか。",["駅の受付","病院","学校の教室","喫茶店"],0,"Pesan menyebutkan payung yang ditemukan disimpan di loket stasiun."],
  ["読解 · Membaca","noSmoking","たばこを吸ってもいいですか。",["はい、どこでもいいです。","いいえ、ここは禁煙です。","はい、病院で吸えます。","いいえ、外は禁煙です。"],1,"Papan 禁煙 berarti dilarang merokok."],
  ["読解 · Membaca","busSchedule","バスは何時に駅に着きますか。",["8:20","8:30","8:40","9:00"],2,"Jadwal menunjukkan bus tiba di stasiun pukul 8.40。"]
];
jftQuestionBank.push(...jftExtraQuestionBank.map(([section,image,prompt,options,answer,explanation,audio])=>({section,image,prompt,options,answer,explanation,audio})));
let jftIndex=0;
let jftScore=0;
let jftAudioPlays=0;
function jftIllustration(kind){
  const art={
    camera:'<svg viewBox="0 0 320 170" role="img" aria-label="Kamera"><rect width="320" height="170" rx="16" fill="#e9eef8"/><rect x="75" y="55" width="170" height="88" rx="15" fill="#26364e"/><path d="M112 55l14-20h55l14 20" fill="#26364e"/><circle cx="160" cy="99" r="34" fill="#a9c6e8"/><circle cx="160" cy="99" r="20" fill="#486b91"/></svg>',
    umbrella:'<svg viewBox="0 0 320 170" role="img" aria-label="Payung"><rect width="320" height="170" rx="16" fill="#eaf4fb"/><path d="M58 82Q160 5 262 82Q218 66 174 82Q130 66 86 82Z" fill="#d64b52"/><path d="M160 80v53q0 20 18 20q15 0 15-15" fill="none" stroke="#26364e" stroke-width="9" stroke-linecap="round"/><path d="M85 31l-8 17m55-27l-8 17m76-17l-8 17" stroke="#5a9bc5" stroke-width="5"/> </svg>',
    gift:'<svg viewBox="0 0 320 170" role="img" aria-label="Hadiah"><rect width="320" height="170" rx="16" fill="#fff1e8"/><rect x="78" y="70" width="164" height="78" rx="8" fill="#e96b64"/><rect x="68" y="56" width="184" height="24" rx="7" fill="#d94d58"/><path d="M151 56C112 57 115 24 137 29q18 4 23 27m8 0c5-23 30-31 39-17q11 18-39 17" fill="none" stroke="#f6cf68" stroke-width="10"/><path d="M160 57v91" stroke="#f6cf68" stroke-width="12"/></svg>',
    cafe:'<svg viewBox="0 0 320 170" role="img" aria-label="Kedai kopi"><rect width="320" height="170" rx="16" fill="#fff5e4"/><rect x="64" y="46" width="192" height="102" rx="10" fill="#f2d6a7"/><path d="M54 50l106-35 106 35" fill="#be6346"/><rect x="97" y="78" width="54" height="70" rx="5" fill="#fff"/><path d="M151 91h14q18 0 9 18q-4 8-23 8" fill="none" stroke="#fff" stroke-width="8"/><rect x="190" y="77" width="42" height="71" fill="#e8b85e"/></svg>',
    calendar:'<svg viewBox="0 0 320 170" role="img" aria-label="Kalender rapat"><rect width="320" height="170" rx="16" fill="#eef2fa"/><rect x="76" y="25" width="168" height="125" rx="12" fill="#fff" stroke="#cbd4e2" stroke-width="3"/><path d="M76 60h168" stroke="#d6535a" stroke-width="15"/><path d="M112 18v24m96-24v24" stroke="#26364e" stroke-width="8"/><text x="160" y="91" text-anchor="middle" font-size="17" fill="#53647c">会議</text><text x="160" y="130" text-anchor="middle" font-size="34" fill="#26364e">10:00</text></svg>',
    shopping:'<svg viewBox="0 0 320 170" role="img" aria-label="Belanja susu dan roti"><rect width="320" height="170" rx="16" fill="#edf7ef"/><path d="M77 60h72l-7 88H84Z" fill="#fff" stroke="#7fa98c" stroke-width="3"/><path d="M77 60l16-23h41l15 23" fill="#9dc7e5"/><text x="113" y="112" text-anchor="middle" font-size="18" fill="#53647c">牛乳</text><path d="M184 102q0-38 36-38t36 38v31h-72Z" fill="#d99554"/></svg>',
    notice:'<svg viewBox="0 0 320 170" role="img" aria-label="Pengumuman toko"><rect width="320" height="170" rx="16" fill="#f2f4f8"/><rect x="64" y="16" width="192" height="138" rx="8" fill="#fff" stroke="#cbd4e2" stroke-width="3"/><text x="160" y="48" text-anchor="middle" font-size="19" fill="#26364e">営業時間</text><text x="160" y="80" text-anchor="middle" font-size="17" fill="#53647c">9:00 ～ 18:00</text><text x="160" y="127" text-anchor="middle" font-size="18" fill="#d6535a">水曜日休み</text></svg>',
    train:'<svg viewBox="0 0 320 170" role="img" aria-label="Jadwal kereta"><rect width="320" height="170" rx="16" fill="#eaf2f8"/><rect x="38" y="20" width="244" height="130" rx="9" fill="#26364e"/><text x="160" y="58" text-anchor="middle" font-size="22" fill="#fff">東京行き</text><path d="M62 73h196" stroke="#7c90ad" stroke-width="2"/><text x="160" y="120" text-anchor="middle" font-size="38" fill="#f6cf68">10:15</text></svg>',
    book:'<svg viewBox="0 0 320 170" role="img" aria-label="Buku"><rect width="320" height="170" rx="16" fill="#eef2fa"/><path d="M70 42q45-18 90 8v86q-45-26-90-8Zm180 0q-45-18-90 8v86q45-26 90-8Z" fill="#fff" stroke="#53647c" stroke-width="4"/><text x="110" y="96" text-anchor="middle" font-size="20" fill="#26364e">本</text></svg>',
    bag:'<svg viewBox="0 0 320 170" role="img" aria-label="Tas"><rect width="320" height="170" rx="16" fill="#fbf0e6"/><path d="M91 65h138l13 83H78Z" fill="#c98355"/><path d="M122 69V50q0-30 38-30t38 30v19" fill="none" stroke="#8f5838" stroke-width="10"/></svg>',
    phone:'<svg viewBox="0 0 320 170" role="img" aria-label="Telepon"><rect width="320" height="170" rx="16" fill="#edf4fa"/><rect x="124" y="17" width="72" height="136" rx="13" fill="#26364e"/><rect x="132" y="34" width="56" height="98" rx="4" fill="#dceefa"/><text x="160" y="90" text-anchor="middle" font-size="16" fill="#26364e">電話</text></svg>',
    clock:'<svg viewBox="0 0 320 170" role="img" aria-label="Jam"><rect width="320" height="170" rx="16" fill="#fff5e4"/><circle cx="160" cy="82" r="55" fill="#fff" stroke="#26364e" stroke-width="7"/><path d="M160 42v42l30 18" fill="none" stroke="#d6535a" stroke-width="7" stroke-linecap="round"/><text x="160" y="157" text-anchor="middle" font-size="14" fill="#53647c">時計</text></svg>',
    hospital:'<svg viewBox="0 0 320 170" role="img" aria-label="Rumah sakit"><rect width="320" height="170" rx="16" fill="#edf5f6"/><rect x="86" y="39" width="148" height="110" rx="7" fill="#fff" stroke="#8299a5" stroke-width="3"/><path d="M145 39V18h30v21" fill="#fff" stroke="#8299a5" stroke-width="3"/><rect x="148" y="50" width="24" height="48" fill="#d6535a"/><rect x="136" y="62" width="48" height="24" fill="#d6535a"/></svg>',
    bus:'<svg viewBox="0 0 320 170" role="img" aria-label="Bus"><rect width="320" height="170" rx="16" fill="#eef5ed"/><rect x="62" y="38" width="196" height="94" rx="22" fill="#e6b84f"/><rect x="79" y="53" width="50" height="34" fill="#d9edf4"/><rect x="138" y="53" width="50" height="34" fill="#d9edf4"/><rect x="197" y="53" width="43" height="34" fill="#d9edf4"/><circle cx="103" cy="135" r="15" fill="#26364e"/><circle cx="220" cy="135" r="15" fill="#26364e"/></svg>',
    meal:'<svg viewBox="0 0 320 170" role="img" aria-label="Makan siang"><rect width="320" height="170" rx="16" fill="#fff2e3"/><ellipse cx="160" cy="104" rx="94" ry="38" fill="#fff" stroke="#d7dce4" stroke-width="5"/><ellipse cx="160" cy="99" rx="63" ry="24" fill="#efc66d"/><path d="M118 95q38-30 78 0q-38 28-78 0" fill="#70a56e"/><text x="160" y="157" text-anchor="middle" font-size="15" fill="#53647c">昼ご飯</text></svg>',
    car:'<svg viewBox="0 0 320 170" role="img" aria-label="Mobil"><rect width="320" height="170" rx="16" fill="#eaf2f8"/><path d="M66 104l17-42q7-17 26-17h93q22 0 34 22l18 37v28H66Z" fill="#5686ad"/><path d="M102 60h92l19 32H91Z" fill="#d7edf7"/><circle cx="108" cy="132" r="17" fill="#26364e"/><circle cx="219" cy="132" r="17" fill="#26364e"/></svg>',
    desk:'<svg viewBox="0 0 320 170" role="img" aria-label="Meja"><rect width="320" height="170" rx="16" fill="#f7f0e7"/><path d="M72 65h176v28H72Z" fill="#b87b4e"/><path d="M88 93v54m144-54v54" stroke="#8f5838" stroke-width="11"/><rect x="125" y="34" width="70" height="29" rx="4" fill="#fff" stroke="#cbd4e2" stroke-width="3"/><text x="160" y="54" text-anchor="middle" font-size="13" fill="#53647c">ノート</text></svg>',
    office:'<svg viewBox="0 0 320 170" role="img" aria-label="Gedung kantor"><rect width="320" height="170" rx="16" fill="#eef2fa"/><rect x="88" y="24" width="144" height="126" fill="#7a91aa"/><path d="M108 43h30v25h-30zm54 0h30v25h-30zm-54 42h30v25h-30zm54 0h30v25h-30z" fill="#dceefa"/><rect x="151" y="113" width="34" height="37" fill="#f4d28a"/></svg>',
    message:'<svg viewBox="0 0 320 170" role="img" aria-label="Pesan tertulis"><rect width="320" height="170" rx="16" fill="#f2f4f8"/><rect x="66" y="28" width="188" height="114" rx="8" fill="#fff" stroke="#cbd4e2" stroke-width="3"/><path d="M82 52h120m-120 20h150m-150 20h108" stroke="#9da8ba" stroke-width="5" stroke-linecap="round"/><path d="M205 119l20 12 20-12" fill="none" stroke="#d6535a" stroke-width="5"/></svg>',
    menu:'<svg viewBox="0 0 320 170" role="img" aria-label="Menu makanan"><rect width="320" height="170" rx="16" fill="#fff3e4"/><rect x="80" y="16" width="160" height="138" rx="8" fill="#fff" stroke="#cbd4e2" stroke-width="3"/><text x="160" y="48" text-anchor="middle" font-size="19" fill="#26364e">メニュー</text><text x="160" y="86" text-anchor="middle" font-size="17" fill="#53647c">カレー 700円</text><text x="160" y="120" text-anchor="middle" font-size="15" fill="#53647c">コーヒー 300円</text></svg>',
    map:'<svg viewBox="0 0 320 170" role="img" aria-label="Peta sederhana"><rect width="320" height="170" rx="16" fill="#edf5ed"/><path d="M44 45h232M44 90h232M44 135h232M88 25v125m72-125v125m76-125v125" stroke="#c5d9cb" stroke-width="8"/><path d="M74 127l77-71 86 30" fill="none" stroke="#d6535a" stroke-width="7" stroke-dasharray="10 7"/><circle cx="74" cy="127" r="10" fill="#d6535a"/><circle cx="237" cy="86" r="10" fill="#26364e"/></svg>',
    rain:'<svg viewBox="0 0 320 170" role="img" aria-label="Hujan dan payung"><rect width="320" height="170" rx="16" fill="#eaf4fb"/><path d="M59 87Q160 10 261 87Q217 70 173 87Q129 70 85 87Z" fill="#557fa5"/><path d="M160 85v49q0 19 18 19q15 0 15-15" fill="none" stroke="#26364e" stroke-width="8"/><path d="M93 119l-7 16m44-14l-7 16m76-17l-7 16" stroke="#5a9bc5" stroke-width="5"/></svg>',
    work:'<svg viewBox="0 0 320 170" role="img" aria-label="Jadwal kerja"><rect width="320" height="170" rx="16" fill="#eef2fa"/><rect x="70" y="24" width="180" height="124" rx="8" fill="#fff" stroke="#cbd4e2" stroke-width="3"/><text x="160" y="53" text-anchor="middle" font-size="18" fill="#26364e">勤務時間</text><text x="160" y="89" text-anchor="middle" font-size="16" fill="#53647c">月 ～ 金</text><text x="160" y="122" text-anchor="middle" font-size="25" fill="#d6535a">9:00-17:00</text></svg>',
    elevatorNotice:'<svg viewBox="0 0 320 170" role="img" aria-label="Pengumuman lift rusak, gunakan tangga"><rect width="320" height="170" rx="16" fill="#f2f4f8"/><rect x="48" y="14" width="224" height="142" rx="8" fill="#fff" stroke="#cbd4e2" stroke-width="3"/><text x="160" y="48" text-anchor="middle" font-size="20" fill="#d6535a">故障中</text><text x="160" y="82" text-anchor="middle" font-size="17" fill="#26364e">エレベーター</text><text x="160" y="122" text-anchor="middle" font-size="17" fill="#53647c">階段をご利用ください</text></svg>',
    messageTime:'<svg viewBox="0 0 320 170" role="img" aria-label="Pesan bertemu di stasiun pukul enam"><rect width="320" height="170" rx="16" fill="#f2f4f8"/><rect x="58" y="18" width="204" height="134" rx="10" fill="#fff" stroke="#cbd4e2" stroke-width="3"/><text x="160" y="51" text-anchor="middle" font-size="17" fill="#26364e">駅で会いましょう</text><text x="160" y="94" text-anchor="middle" font-size="18" fill="#53647c">午後6時</text><text x="160" y="127" text-anchor="middle" font-size="14" fill="#d6535a">あとでね！</text></svg>',
    trashSchedule:'<svg viewBox="0 0 320 170" role="img" aria-label="Jadwal sampah, botol dan kaleng hari Selasa"><rect width="320" height="170" rx="16" fill="#f2f4f8"/><rect x="55" y="14" width="210" height="142" rx="8" fill="#fff" stroke="#cbd4e2" stroke-width="3"/><text x="160" y="48" text-anchor="middle" font-size="19" fill="#26364e">ごみの日</text><text x="160" y="86" text-anchor="middle" font-size="17" fill="#53647c">びん・かん</text><text x="160" y="126" text-anchor="middle" font-size="22" fill="#d6535a">火曜日</text></svg>',
    clinicNotice:'<svg viewBox="0 0 320 170" role="img" aria-label="Klinik tutup hari Minggu"><rect width="320" height="170" rx="16" fill="#edf5f6"/><rect x="58" y="14" width="204" height="142" rx="8" fill="#fff" stroke="#cbd4e2" stroke-width="3"/><text x="160" y="49" text-anchor="middle" font-size="20" fill="#26364e">病院のお知らせ</text><text x="160" y="91" text-anchor="middle" font-size="17" fill="#53647c">休診日</text><text x="160" y="128" text-anchor="middle" font-size="22" fill="#d6535a">日曜日</text></svg>',
    lostFound:'<svg viewBox="0 0 320 170" role="img" aria-label="Payung ditemukan di loket stasiun"><rect width="320" height="170" rx="16" fill="#f2f4f8"/><rect x="58" y="14" width="204" height="142" rx="8" fill="#fff" stroke="#cbd4e2" stroke-width="3"/><text x="160" y="47" text-anchor="middle" font-size="18" fill="#26364e">忘れ物</text><text x="160" y="84" text-anchor="middle" font-size="16" fill="#53647c">かさが届いています</text><text x="160" y="123" text-anchor="middle" font-size="17" fill="#d6535a">駅の受付</text></svg>',
    noSmoking:'<svg viewBox="0 0 320 170" role="img" aria-label="Dilarang merokok"><rect width="320" height="170" rx="16" fill="#f7f1f1"/><circle cx="160" cy="73" r="48" fill="#fff" stroke="#d6535a" stroke-width="8"/><path d="M128 74h62m-62 11h48" stroke="#53647c" stroke-width="7"/><path d="M127 41l66 65" stroke="#d6535a" stroke-width="8"/><text x="160" y="148" text-anchor="middle" font-size="20" fill="#26364e">禁煙</text></svg>',
    trainOsaka:'<svg viewBox="0 0 320 170" role="img" aria-label="Kereta ke Osaka pukul 9.50"><rect width="320" height="170" rx="16" fill="#eaf2f8"/><rect x="38" y="20" width="244" height="130" rx="9" fill="#26364e"/><text x="160" y="58" text-anchor="middle" font-size="22" fill="#fff">大阪行き</text><path d="M62 73h196" stroke="#7c90ad" stroke-width="2"/><text x="160" y="120" text-anchor="middle" font-size="38" fill="#f6cf68">9:50</text></svg>',
    busSchedule:'<svg viewBox="0 0 320 170" role="img" aria-label="Bus tiba di stasiun pukul 8.40"><rect width="320" height="170" rx="16" fill="#eef5ed"/><rect x="50" y="17" width="220" height="136" rx="9" fill="#fff" stroke="#cbd4e2" stroke-width="3"/><text x="160" y="50" text-anchor="middle" font-size="19" fill="#26364e">バス時刻表</text><text x="160" y="87" text-anchor="middle" font-size="16" fill="#53647c">駅に着きます</text><text x="160" y="128" text-anchor="middle" font-size="27" fill="#d6535a">8:40</text></svg>',
  };
  return `<div class="jft-illustration">${art[kind]||""}</div>`;
}
function startJftTest(){jftIndex=0;jftScore=0;jftAudioPlays=0;renderJftQuestion();}
function renderJftQuestion(){
  if(jftIndex>=jftQuestionBank.length){
    const percent=Math.round(jftScore/jftQuestionBank.length*100);state.quizHistory.push(percent);saveState();
    document.getElementById("app").innerHTML=`<div class="page-heading"><div><h1>Hasil latihan JFT-Basic</h1><p>Latihan selesai. Nilainya tersimpan di riwayat belajar.</p></div></div><section class="quiz-card jft-result"><strong>${jftScore} / ${jftQuestionBank.length}</strong><p>Nilai latihan: ${percent}%</p><p class="source-note">Ini latihan orisinal bergaya JFT-Basic, bukan soal resmi.</p><button class="primary-btn" data-jft-retry>Ulangi tes</button><button class="secondary-btn" data-jft-exit style="margin-left:8px">Kembali</button></section>`;return;
  }
  const q=jftQuestionBank[jftIndex];
  document.getElementById("app").innerHTML=`<div class="page-heading"><div><h1>Latihan JFT-Basic</h1><p>Soal ${jftIndex+1} dari ${jftQuestionBank.length} · ${q.section}</p></div><button class="secondary-btn" data-jft-exit>Keluar</button></div><section class="quiz-card jft-question">${jftIllustration(q.image)}${q.audio?`<button class="secondary-btn jft-audio" data-jft-audio>▶ Dengarkan choukai · 2 kali</button>`:""}<h2>${q.prompt}</h2><div class="quiz-options">${q.options.map((option,index)=>`<button class="quiz-option" data-jft-answer="${index}">${String.fromCharCode(65+index)}. ${option}</button>`).join("")}</div><div id="jftFeedback"></div></section>`;
}
function playJftAudio(button){
  const q=jftQuestionBank[jftIndex];
  if(!q?.audio)return;
  if(!("speechSynthesis" in window)||!("SpeechSynthesisUtterance" in window)){toast("Audio suara tidak didukung browser ini.");return;}
  if(jftAudioPlays>=2){toast("Audio untuk soal ini sudah diputar dua kali.");return;}
  window.speechSynthesis.cancel();
  const utterance=new SpeechSynthesisUtterance(q.audio);utterance.lang="ja-JP";utterance.rate=0.88;
  const japaneseVoice=window.speechSynthesis.getVoices().find(voice=>voice.lang.toLowerCase().startsWith("ja"));if(japaneseVoice)utterance.voice=japaneseVoice;
  jftAudioPlays++;button.textContent=`▶ Dengarkan choukai · sisa ${2-jftAudioPlays} kali`;
  window.speechSynthesis.speak(utterance);
}
function answerJftQuestion(button){
  const q=jftQuestionBank[jftIndex];const correct=Number(button.dataset.jftAnswer)===q.answer;
  if(correct)jftScore++;
  document.querySelectorAll("[data-jft-answer]").forEach(option=>{option.disabled=true;if(Number(option.dataset.jftAnswer)===q.answer)option.classList.add("correct")});
  if(!correct)button.classList.add("wrong");
  const transcript=q.audio?`<p class="jft-transcript"><strong>Teks audio:</strong> ${q.audio}</p>`:"";
  document.getElementById("jftFeedback").innerHTML=`<div class="explanation"><strong>${correct?"Jawaban benar!":"Jawaban belum tepat."}</strong><br>${q.explanation}${transcript}</div><button class="primary-btn" data-jft-next>Soal berikutnya</button>`;
}
function renderExercise(){
  const categories=["Kotoba","Bunpou","Partikel","Konjugasi","Kanji"];
  document.getElementById("app").innerHTML=`<div class="page-heading"><div><h1>Latihan Soal</h1><p>Pilih bidang latihan; setiap soal memiliki pembahasan setelah dijawab.</p></div></div><div class="lesson-grid">${categories.map(category=>{const count=quizSets.filter(q=>q.category===category).length;return `<button class="lesson-tile" data-exercise-category="${category}"><span class="chapter">${category}</span><h3>Latihan ${category}</h3><p>${count} soal tersedia dengan pembahasan.</p></button>`;}).join("")}<button class="lesson-tile" data-exercise-category="Campuran"><span class="chapter">Semua topik</span><h3>Latihan Campuran</h3><p>${quizSets.length} soal dari semua bidang.</p></button><button class="lesson-tile" id="startJftTest"><span class="chapter">JFT-Basic</span><h3>Latihan gaya JFT</h3><p>50 soal orisinal dalam empat bagian, termasuk choukai dengan audio dan ilustrasi.</p></button></div>`;
  document.querySelectorAll("[data-exercise-category]").forEach(button=>button.onclick=()=>button.dataset.exerciseCategory==="Campuran"?startExerciseQuiz(quizSets,"Latihan Campuran"):renderExerciseCategory(button.dataset.exerciseCategory));
}
function startExerciseQuiz(questions,title){
  activeQuizSets=questions;
  activeQuizTitle=title;
  quizIndex=0;quizScore=0;quizAnswers=[];
  showQuiz();
}
function renderExerciseCategory(category){
  const questions=quizSets.filter(q=>q.category===category);
  if(!questions.length){toast(`Belum ada soal kategori ${category}`);return renderExercise();}
  startExerciseQuiz(questions,`Latihan ${category}`);
}
function renderComparisons(){
  const pairs=[
    ["は vs が","は menandai topik; が menandai subjek atau fokus informasi.","私が先生です。 (Saya yang guru.)","私は先生です。 (Saya adalah guru.)"],
    ["に vs で","に untuk waktu/tujuan/keberadaan; で untuk tempat melakukan kegiatan.","学校に行きます。","図書館で勉強します。"],
    ["～てください vs ～てもいいです","てください meminta; てもいいです memberi atau meminta izin.","開けてください。","開けてもいいですか。"],
    ["～たいです vs ～ほしいです","たい untuk keinginan melakukan; ほしい untuk keinginan memiliki.","日本へ行きたいです。","新しい本がほしいです。"]
  ];
  document.getElementById("app").innerHTML=`<div class="page-heading"><div><h1>Perbandingan Bunpou</h1><p>Pola yang sering membingungkan pemula.</p></div></div>${pairs.map(p=>`<article class="pattern"><h3>${p[0]}</h3><div class="pattern-meta"><div><strong>Perbedaan</strong>${p[1]}</div><div><strong>Contoh 1</strong>${p[2]}<br><strong>Contoh 2</strong>${p[3]}</div></div></article>`).join("")}`;
}

function toast(message){
  const t=document.getElementById("toast");t.textContent=message;t.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove("show"),2200);
}
function navigate(page){
  setActive(page);
  const app=document.getElementById("app");
  if(page==="dashboard")renderDashboard();
  else if(page==="lessons")renderLessons(0,25,"Minna no Nihongo I");
  else if(page==="lessons-ii")renderLessons(25,50,"Minna no Nihongo II");
  else if(page==="grammar")renderGrammar();
  else if(page==="vocabulary")renderVocabulary();
  else if(page==="conjugation")renderConjugation();
  else if(page==="kanji")renderKanji();
  else if(page==="kana")renderKanaStudy();
  else if(page==="particles")renderParticles();
  else if(page==="audit")renderAudit();
  else if(page==="exercise")renderExercise();
  else if(page==="quiz")renderQuiz();
  else if(page==="progress")renderProgress();
  else if(page==="dictionary")renderDictionary();
  else if(page==="favorites")renderFavorites();
  else if(page==="comparisons")renderComparisons();
  document.getElementById("sidebar").classList.remove("open");document.getElementById("overlay").classList.remove("show");
  window.scrollTo({top:0,behavior:"smooth"});
}

document.addEventListener("click",e=>{
  const jftStart=e.target.closest("#startJftTest");if(jftStart){startJftTest();return;}
  const jftAudio=e.target.closest("[data-jft-audio]");if(jftAudio){playJftAudio(jftAudio);return;}
  const jftAnswer=e.target.closest("[data-jft-answer]");if(jftAnswer){answerJftQuestion(jftAnswer);return;}
  if(e.target.closest("[data-jft-next]")){jftIndex++;jftAudioPlays=0;renderJftQuestion();return;}
  if(e.target.closest("[data-jft-retry]")){startJftTest();return;}
  if(e.target.closest("[data-jft-exit]")){window.speechSynthesis?.cancel();navigate("exercise");return;}
  const kanaScriptButton=e.target.closest("[data-kana-script]");
  if(kanaScriptButton){kanaScript=kanaScriptButton.dataset.kanaScript;renderKanaStudy();return;}
  const kanaGroupButton=e.target.closest("[data-kana-group]");
  if(kanaGroupButton){kanaGroup=kanaGroupButton.dataset.kanaGroup;renderKanaStudy();return;}
  const kanaQuizButton=e.target.closest("[data-kana-quiz]");
  if(kanaQuizButton){startKanaQuiz(kanaQuizButton.dataset.kanaQuiz);return;}
  const kanaAnswer=e.target.closest("[data-kana-answer]");
  if(kanaAnswer){
    document.querySelectorAll("[data-kana-answer]").forEach(button=>{button.disabled=true;if(button.dataset.kanaAnswer===currentKanaQuestion?.romaji)button.classList.add("correct")});
    const correct=kanaAnswer.dataset.kanaAnswer===currentKanaQuestion?.romaji;
    if(correct)kanaQuizScore++;
    if(!correct)kanaAnswer.classList.add("wrong");
    document.getElementById("kanaQuizFeedback").innerHTML=`<div class="explanation"><strong>${correct?"Benar!":"Belum tepat."}</strong> ${currentKanaQuestion.character} dibaca ${currentKanaQuestion.romaji}.</div><button class="primary-btn" data-kana-next>Soal berikutnya</button>`;
    return;
  }
  if(e.target.closest("[data-kana-next]")){kanaQuizIndex++;showKanaQuizQuestion();return;}
  const kotobaChapterBtn=e.target.closest("[data-kotoba-chapter]");
  if(kotobaChapterBtn){renderKotobaChapter(+kotobaChapterBtn.dataset.kotobaChapter);return;}
  const kotobaDetail=e.target.closest("[data-kotoba-detail]");
  if(kotobaDetail){showKotobaDetail(+kotobaDetail.dataset.kotobaDetail);return;}
  const bunpou=e.target.closest("[data-view-bunpou]");
  if(bunpou){renderLesson(+bunpou.dataset.viewBunpou);setActive("lesson");return;}
  const cardStatus=e.target.closest("[data-card-status]");
  if(cardStatus){
    const words=flashcardQueue.length?flashcardQueue:getKotobaWords(kotobaChapter);
    const w=words[flashcardIndex % words.length];
    const key=`${kotobaChapter+1}:${w[2]}`;
    state.kotobaStatus[key]=cardStatus.dataset.cardStatus;
    saveState();
    if(cardStatus.dataset.cardStatus==="belum"||cardStatus.dataset.cardStatus==="sedang"){
      const repeated=words.splice(flashcardIndex % words.length,1)[0];
      words.push(repeated);
    }else{
      flashcardIndex++;
    }
    flashcardFlipped=false;
    renderFlashcard();
    toast(cardStatus.dataset.cardStatus==="hafal"?"Kosakata ditandai sudah hafal":"Status flashcard disimpan");
    return;
  }
  const kotobaAnswer=e.target.closest("[data-kotoba-answer]");
  if(kotobaAnswer){
    const answer=kotobaAnswer.dataset.kotobaAnswer;
    document.querySelectorAll("[data-kotoba-answer]").forEach(b=>b.disabled=true);
    const result=document.getElementById("kotobaExerciseResult");
    const current=currentKotobaQuestion;
    const correct=answer===current?.correctValue;
    if(correct) kotobaExerciseScore++;
    kotobaAnswer.classList.add(correct?"correct":"wrong");
    const correctOption=[...document.querySelectorAll("[data-kotoba-answer]")].find(button=>button.dataset.kotobaAnswer===current?.correctValue);
    correctOption?.classList.add("correct");
    const word=current?.word;
    const explanation=current?.type===3
      ?`Bacaan <b>${word[0]}</b> adalah <b>${word[1]}</b> (${word[2]}). Artinya: ${word[3]}.`
      :current?.type===4
        ?`<b>${word[5]}</b>${word[6]?`<br>Romaji: ${word[6]}`:""}<br>Artinya: <b>${word[7]}</b>`
        :`<b>${word[0]}</b>（${word[1]}）dibaca <b>${word[2]}</b> dan berarti <b>${word[3]}</b>.${word[5]?`<br>Contoh: <span class="japanese">${word[5]}</span>${word[6]?`<br>Romaji: ${word[6]}`:""}${word[7]?`<br>Arti: ${word[7]}`:""}`:""}`;
    result.innerHTML=`<div class="explanation"><strong>${correct?"Jawaban benar!":"Jawaban belum tepat."}</strong><br>${explanation}</div><button class="primary-btn" style="margin-top:12px" id="nextKotobaExercise">Soal berikutnya</button>`;
    document.getElementById("nextKotobaExercise").onclick=()=>{kotobaExerciseIndex++;showKotobaExerciseQuestion();};
    return;
  }
  const lesson=e.target.closest("[data-lesson]");
  if(lesson){renderLesson(+lesson.dataset.lesson);setActive("lesson");return;}
  const nav=e.target.closest("[data-page]");
  if(nav){navigate(nav.dataset.page);return;}
  const go=e.target.closest("[data-page-go]");
  if(go){if(go.dataset.pageGo==="kana"){navigate("kana");return;}const n=go.dataset.lesson;if(n!==undefined){renderLesson(+n);setActive("lessons")}else navigate(go.dataset.pageGo);}
});
document.getElementById("menuBtn").onclick=()=>{document.getElementById("sidebar").classList.add("open");document.getElementById("overlay").classList.add("show")};
document.getElementById("sidebarClose").onclick=document.getElementById("overlay").onclick=()=>{document.getElementById("sidebar").classList.remove("open");document.getElementById("overlay").classList.remove("show")};
document.getElementById("themeBtn").onclick=()=>document.body.classList.toggle("dark");
document.getElementById("globalSearch").onkeydown=e=>{
  if(e.key==="Enter"){const q=e.target.value.trim().toLowerCase();if(!q)return;const i=chapters.findIndex(c=>(c[0]+" "+c[1].join(" ")).toLowerCase().includes(q));if(i>=0)renderLesson(i);else toast("Materi tidak ditemukan");}
};
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();document.getElementById("globalSearch").focus()}});

navMarkup();
navigate("dashboard");
