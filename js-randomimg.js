// IMAS RANDOM

const srcArray = [
    "img-web/atyuidf81.jpg",
    "img-web/WhatsApp Image 2025-09-14 at 15.55.18 (1).jpeg",
    "img-web/WhatsApp Image 2025-09-14 at 15.53.48.jpeg",
    "img-web/WhatsApp Image 2025-09-14 at 15.53.49 (1).jpeg",
    "img-web/WhatsApp Image 2025-09-14 at 15.53.49.jpeg",
    "img-web/WhatsApp Image 2025-09-14 at 15.55.14.jpeg",
    "img-web/WhatsApp Image 2025-09-14 at 15.55.15 (1).jpeg",
    "img-web/WhatsApp Image 2025-09-14 at 15.55.15 (2).jpeg",
    "img-web/WhatsApp Image 2025-09-14 at 15.55.15.jpeg",
    "img-web/WhatsApp Image 2025-09-14 at 15.55.16 (1).jpeg",
    "img-web/WhatsApp Image 2025-09-14 at 15.55.16.jpeg",
    "img-web/WhatsApp Image 2025-09-14 at 15.55.17 (1).jpeg",
    "img-web/WhatsApp Image 2025-09-14 at 15.55.17.jpeg",
    "img-web/WhatsApp Image 2025-09-14 at 15.55.18.jpeg",
    "img-web/JSIAJS.gif",
    "img-web/gif1~mv2.gif",

    "img-web/karekano2.jpg",
    "img-web/iadeiaw.jpg",
    "img-web/Screenshot_20250531_105023_Instagram.jpg",
    "img-web/tyuiopop.jpg",
    "img-web/3A9DWO.jpg",
    "img-web/20250608_125850.jpeg",
    "img-web/021o0wo102o.jpg",
    "img-web/ifjifa.jpg",
    "img-web/129jdd19jd.jpg",
    "img-web/Screenshot_20250627_074545_WhatsApp.jpg",
    "img-web/au89fu329fik23 2.jpg",
    "img-web/Screenshot_20250528_185654_Shazam.jpg",
    "img-web/20250507_105809.jpeg",
    "img-web/FGHJK56789.jpg",
    "img-web/yokai_kappa2 y pepino.jpg",
    "img-web/20250608_131628.jpeg",
    "img-web/20250608_153147.jpeg",
    "img-web/ghj9j9.jpg",
    "img-web/20250602_150445.jpeg",
    "img-web/t093iwg9tbg61.jpg",
    "img-web/20250430_130548.jpeg",
    "img-web/20250604_123435.jpeg",
    "img-web/20250525_142121.jpeg",
    "img-web/20250617_221508.jpeg",
    "img-web/asdf8912.jpg",
    "img-web/ASDKASOKD.jpg",
    "img-web/´pojhgsjjnas.jpg",
    "img-web/20250503_114416.jpeg",
    "img-web/askaoskdo.jpg",
    "img-web/Screenshot_20250603_181814_Google.jpg",
    "img-web/20250507_142946.jpeg",
    "img-web/d002k1d0.jpg",
    "img-web/UIOP.jpg",
    "img-web/20250430_142837.jpeg",
    "img-web/YHAJSD8F.jpg",
    "img-web/20250626_112052.jpg",
    "img-web/20250507_152546.jpeg",
    "img-web/aodomsaod.jpg",
    "img-web/20250617_224527.jpeg",
    "img-web/koodkoak1.jpg",
    "img-web/20250430_130525.jpeg",
    "img-web/Screenshot_20241118_074138_Instagram.jpg",
    "img-web/karekano3.jpg",
    "img-web/20250504_222401.jpeg",
    "img-web/20250507_170102.jpeg",
    "img-web/10dk120d.jpg",
    "img-web/0987ytphg.jpg",
    "img-web/20250430_120856.jpeg",
    "img-web/d021dk120.jpg",
    "img-web/20250430_142840.jpeg",
    "img-web/20200220_135112.jpg",
    "img-web/8i65pye4T.jpg",
    "img-web/Screenshot_20250116_103129_Instagram.jpg",
    "img-web/A0'EO02KE12.jpg",
    "img-web/20250609_123954.jpeg",
    "img-web/20250430_132304.jpeg",
    "img-web/20250525_154256.jpeg",
    "img-web/20250617_213320.jpeg",
    "img-web/saize-p una.jpg",
    "img-web/20250419_151412.jpeg",
    "img-web/dkaosdkoas.jpg",
    "img-web/20250430_123503.jpeg",
    "img-web/Screenshot_20250401_120945_SoundCloud.jpg",
    "img-web/ikoalsdfa.jpg",
    "img-web/itaru hinoue.jpg",
    "img-web/Opera Instantánea_2024-07-19_185628_www3.animeflv.net.png",
    "img-web/20250507_171705.jpeg",
    "img-web/20250507_143731.jpeg",
    "img-web/20250617_215309.jpeg",
    "img-web/20250430_145917.jpeg",
    "img-web/WhatsApp Image 2025-09-23 at 15.36.37.jpeg",
    "img-web/WhatsApp Image 2025-09-23 at 15.36.38 (1).jpeg",
    "img-web/WhatsApp Image 2025-09-23 at 15.36.38.jpeg",
    "img-web/WhatsApp Image 2025-09-23 at 15.36.39.jpeg",
    "img-web/WhatsApp Image 2025-09-23 at 15.39.32 (1).jpeg",
    "img-web/WhatsApp Image 2025-09-23 at 15.39.32 (2).jpeg",
    "img-web/WhatsApp Image 2025-09-23 at 15.39.32.jpeg",
    "img-web/WhatsApp Image 2025-09-23 at 15.39.33.jpeg",
    "img-web/WhatsApp Image 2025-09-23 at 15.39.34 (1).jpeg",
    "img-web/WhatsApp Image 2025-09-23 at 15.39.34.jpeg",
    "img-web/WhatsApp Image 2025-09-23 at 15.39.35.jpeg",
    "img-web/WhatsApp Image 2025-09-23 at 15.39.58.jpeg",
    "img-web/WhatsApp Image 2025-09-23 at 15.39.59 (1).jpeg",
    "img-web/WhatsApp Image 2025-09-23 at 15.39.59.jpeg",
    "img-web/WhatsApp Image 2025-09-23 at 15.40.00 (1).jpeg",
    "img-web/WhatsApp Image 2025-09-23 at 15.40.01.jpeg",
    "img-web/JOJOJ.jpg",
    "img-web/21dwqdsss.jpg",
    "img-web/HYUI8IOOL.jpg",
    "img-web/20250429_110402.jpg",
    "img-web/pasldpas.jpg",
    "img-web/20250604_122947.jpeg",
    "img-web/20250517_172958.jpeg",
    "img-web/20250430_144804.jpeg",
    "img-web/asdoaskd.jpg",
    "img-web/21eqwd.jpg",
    "img-web/20250417_123831.jpeg",
    "img-web/0dkas0kd0as.jpg",
    "img-web/20250428_104235.jpg",
    "img-web/20250423_151712.jpeg",
    "img-web/DAS9ID.jpg",
    "img-web/ico_usada_h52.jpg",
    "img-web/KOKEOKRA.jpg",
    "img-web/299sk9w.jpg",
    "img-web/ghjklñ7890'.jpg",
    "img-web/20250417_123827.jpeg",
    "img-web/20250430_122113.jpeg",
    "img-web/JASDJFA.jpg",
    "img-web/20250423_151211.jpeg",
    "img-web/20250430_121416.jpeg",
    "img-web/482755qc69sc016i.gif",
    "img-web/20250430_115237.jpeg",
    "img-web/20250419_151428.jpeg",
    "img-web/GHJO6789OP.jpg",
    "img-web/koodkoak2.jpg",
    "img-web/berserk bjork.jpg",
    "img-web/dh3msvcjpu8e1.jpeg",
    "img-web/20250514_204912.jpeg",
    "img-web/kisspng-utena-tenj-the-rose-bride-anthy-himemiya-the-ros-5b25839c9a0082.2119166315291851806308.png",
    "img-web/20250525_134116.jpeg",
    "img-web/gary-hill-inasmuch-detail.jpg",
    "img-web/20250516_210946.jpeg",
    "img-web/girls last tour.jpeg",
    "img-web/20250430_123054.jpeg",
    "img-web/Screenshot_20241102_235933_Chrome.jpg",
    "img-web/20250415_170443.jpeg",
    "img-web/BvHMyTI.jpeg",
    "img-web/7218DJ9WK9AK9D.jpg",
    "img-web/lpasldpals.jpg",
    "img-web/0ASI0DAI.jpg",
    "img-web/20250430_133845.jpeg",
    "img-web/yuio219.jpg",
    "img-web/hjkl543w89dci.jpg",
    "img-web/IMG-20250602-WA0004.jpg",
    "img-web/the advantages of being a woman artist.jpg",
    "img-web/20250528_182926.jpeg",
    "img-web/20250614_223008.jpeg",
    "img-web/20250525_151846.jpeg",
    "img-web/20250507_171356.jpeg",
    "img-web/sdasd.jpg",
    "img-web/20250507_172653.jpeg",
    "img-web/20250608_135058.jpeg",
    "img-web/20250507_135823.jpeg",
    "img-web/20250430_132501.jpeg",
    "img-web/Screenshot_20250426_231334_Chrome.jpg",
    "img-web/20250523_195740.jpeg",
    "img-web/adkoskd.jpg",
    "img-web/20250430_123717.jpeg",
    "img-web/vlcsnap-2024-05-07-14h05m03s883.png",
    "img-web/20250430_114608.jpeg",
    "img-web/Screenshot_20250628_230626_Google.jpg",
    "img-web/20250507_113546.jpeg",
    "img-web/20250522_163148.jpeg",
    "img-web/20250608_131534.jpeg",
    "img-web/20250525_144404.jpeg",
    "img-web/1698895729240.jpg",
    "img-web/20250430_132002.jpeg",
    "img-web/asd09ujq.jpg",
    "img-web/20250525_142138.jpeg",
    "img-web/20250417_203655.jpeg",
    "img-web/love and pop1.jpg",
    "img-web/s210s012.jpg",
    "img-web/20250525_145720.jpeg",
    "img-web/20250430_120130.jpg",
    "img-web/YULÑ{12789.jpg",
    "img-web/621295agsbv7ndki.gif",
    "img-web/Screenshot_20250607_055120.jpg",
    "img-web/GHJKYUJI.jpg",
    "img-web/20250617_222825.jpeg",
    "img-web/20250507_132903.jpeg",
    "img-web/20250507_160623.jpeg",
    "img-web/20250507_110034.jpeg",
    "img-web/27311bbb4648b5a99c9eb01acfc66273.jpg",
    "img-web/20250525_153709.jpeg",
    "img-web/koasko.jpg",
    "img-web/21079a2cf7d5a0ef071a4548f8d23818.jpg",
    "img-web/yuioqwd9.jpg",
    "img-web/20250608_172658.jpeg",
    "img-web/koni´l´l.jpg",
    "img-web/poijue9u9d.jpg",
    "img-web/20250430_134733.jpeg",
    "img-web/24301077_10155964806924214_1115119309164964024_n.jpg",
    "img-web/hjkgxyuioe.jpg",
    "img-web/20250609_161952.jpeg",
    "img-web/20250608_210031.jpeg",
    "img-web/20250609_144124.jpeg",
    "img-web/0938kql.jpg",
    "img-web/20250608_131447.jpeg",
    "img-web/20250430_123559.jpg",
    "img-web/20250606_090033.jpeg",
    "img-web/Opera Instantánea_2023-10-05_194905_www.youtube.com.png",
    "img-web/20250602_204409.jpeg",
    "img-web/20250430_115412.jpeg",
    "img-web/20250525_174856.jpeg",
    "img-web/2199k.jpg",
    "img-web/Screenshot_20250601_162429_Instagram.jpg",
    "img-web/20250605_144241.jpeg",
    "img-web/chanpotei synthv3.jfif",
    "img-web/20250525_115554.jpeg",
    "img-web/20250501_162839.jpeg",
    "img-web/20250424_123358.jpeg",
    "img-web/algun dia sere la novia de laguien04.jpeg",
    "img-web/Screenshot 2025-07-30 at 8.58.10 PM.png",
    "img-web/20250507_105934.jpeg",
    "img-web/20250416_161238.jpeg",
    "img-web/20250416_160429.jpeg",
    "img-web/20250524_175059.jpeg",
    "img-web/20250609_135118.jpeg",
    "img-web/20250416_160716.jpeg",
    "img-web/Screenshot_20250622_211741_Google.jpg",
    "img-web/utena apocalipsis de la adolesencia.jpg",
    "img-web/tumblr_641a88349244ad965e4aa2a119ffd43d_77b975e8_1280.jpg",
    "img-web/asdpflaspd.jpg",
    "img-web/20250521_162359.jpeg",
    "img-web/20250525_142134.jpeg",
    "img-web/20250430_115404.jpeg",
    "img-web/Screenshot_20250605_221205_Instagram.jpg",
    "img-web/20250417_123039.jpeg",
    "img-web/129w1.jpg",
    "img-web/love and pop2.jpg",
    "img-web/20250429_111846.jpeg",
    "img-web/20250507_112955.heic",
    "img-web/20250525_145536.jpeg",
    "img-web/anno durmiendo.jpg",
    "img-web/AD9J2392.jpg",
    "img-web/20250430_194342.jpeg",
    "img-web/ah___etto____blehh_by_super_nugget_64_dfkarhn-375w.jpg",
    "img-web/kagami.jpg",
    "img-web/20200211_165136.jpg",
    "img-web/20250508_154414.jpeg",
    "img-web/Screenshot_20250430_122052_Google.jpg",
    "img-web/digicharat1.PNG",
    "img-web/yhndfa9.jpg",
    "img-web/20250430_142209.jpeg",
    "img-web/chanpotei synthv2.jfif",
    "img-web/dfghjkl67890.jpg",
    "img-web/20200220_162646.jpg",
    "img-web/20250430_133825.jpeg",
    "img-web/Screenshot_20250603_125908_Instagram.jpg",
    "img-web/GYHUJIOKPLÁDFA.jpg",
    "img-web/797b53a091d08265178ee8c1920e395c.jpg",
    "img-web/chanpotei synthv.jfif",
    "img-web/20250627_154922.jpeg",
    "img-web/20250416_165939.jpeg",
    "img-web/20250430_115038.jpeg",
    "img-web/20250608_185809.jpeg",
    "img-web/20250430_144522.jpeg",
    "img-web/12789e'dw.jpg",
    "img-web/20200214_201801.jpg",
    "img-web/21218.jpg",
    "img-web/HD-wallpaper-tearfull-call-dress-anime-tears-white-dress-sunshine-talking-on-phone-sadness-trees-phone-call-big-eyes-cellphone-anime-girl.jpg",
    "img-web/20250430_113338.jpeg",
    "img-web/20250503_112659.jpg",
    "img-web/20250430_134732.jpeg",
    "img-web/Screenshot_20250626_112733_Instagram.jpg",
    "img-web/20250507_143011.jpeg",
    "img-web/20250430_123448.jpeg",
    "img-web/GHJKUIOP.jpg",
    "img-web/vlcsnap-2024-02-12-21h17m47s101.png",
    "img-web/glt6.jpg",
    "img-web/ADF2F2.jpg",
    "img-web/20250501_162910.jpeg",
    "img-web/KASKD0ASKD.jpg",
    "img-web/1717610611683.png",
    "img-web/20250529_225046.jpeg",
    "img-web/20250605_141644.jpeg",
    "img-web/hjklñ12678913d.jpg",
    "img-web/askdoask.jpg",
    "img-web/20250608_135413.jpeg",
    "img-web/1lsp12ls1.jpg",
    "img-web/Screenshot_20240607_191855_YouTube.jpg",
    "img-web/20250516_084242.jpg",
    "img-web/20250525_131944.jpeg",
    "img-web/yosuga+no+sora+kasugano+sora.jpg",
    "img-web/VOCALOID.full.1799474.jpg",
    "img-web/20250423_151028.jpeg",
    "img-web/RfOSwucY6J9sl5RIcn7N0e08PfaeAqJHyYCWxZ0DeXWlHd0RVSAkQEgo5RDiBnv09PUFonTouWC8dQe2l70tEnzP.jpg",
    "img-web/1238901k.jpg",
    "img-web/ijisjsa.jpg",
    "img-web/,hjhgfds.jpg",
    "img-web/DASLPAPSKD.jpg",
    "img-web/7892dkwq.jpg",
    "img-web/Tsai ming-liang The hole3.jpg",
    "img-web/Screenshot_20250513_231844_Instagram.jpg",
    "img-web/jed9aewjd.jpg",
    "img-web/20250430_121814.jpeg",
    "img-web/digicharat2.PNG",
    "img-web/20250430_115331.jpeg",
    "img-web/20250430_142340.jpeg",
    "img-web/chise.jpg",
    "img-web/20250531_180130.jpeg",
    "img-web/29i9eai9aiee9.jpg",
    "img-web/20250617_214131.jpeg",
    "img-web/67890dfghjkl.jpg",
    "img-web/20250602_210200.jpeg",
    "img-web/20250417_124323.jpeg",
    "img-web/20250424_123545.jpeg",
    "img-web/Screenshot_20250614_181532_Instagram.jpg",
    "img-web/tyuioapfi9k.jpg",
    "img-web/Eisenstein_Potemkin_2.jpg",
    "img-web/20250501_163024.jpeg",
    "img-web/digicharat3.PNG",
    "img-web/ghjklñ87yuio.jpg",
    "img-web/20250430_132039.jpeg",
    "img-web/20250608_161700.jpeg",
    "img-web/20250525_133406 - copia.jpeg",
    "img-web/spdla9is9.jpg",
    "img-web/DKASODKAO.jpg",
    "img-web/20250525_153704.jpeg",
    "img-web/20250525_133406.jpeg",
    "img-web/20250525_151410.jpeg",
    "img-web/20250608_135331.jpeg",
    "img-web/kokoko.jpg",
    "img-web/Tsai ming-liang The hole2.jpg",
    "img-web/20250507_165640.jpeg",
    "img-web/ghjkl9jko.jpg",
    "img-web/20250507_142925.jpeg",
    "img-web/443876be783b2b34a22d5971577ddaa32f2b578c.jpg",
    "img-web/20250507_112053.jpeg",
    "img-web/122822-marble-cooking-dos-screenshot-i-m-not-sure-if-this-is-a-story.png",
    "img-web/20250609_124544.jpeg",
    "img-web/20250608_185818.jpeg",
    "img-web/20250604_150935.jpeg",
    "img-web/20250519_004215.jpeg",
    "img-web/20250507_132952.jpeg",
    "img-web/20250430_121126.jpeg",
    "img-web/Screenshot_20250531_194040_Instagram.jpg",
    "img-web/20250608_135947.jpeg",
    "img-web/20250430_192655.jpeg",
    "img-web/210d0w.jpg",
    "img-web/20250504_192851.jpeg",
    "img-web/Screenshot_20250529_023457_Google.jpg",
    "img-web/12EWD.jpg",
    "img-web/20250507_171521.jpeg",
    "img-web/20250501_162852.jpeg",
    "img-web/392421mv8sf4dum6.gif",
    "img-web/20250430_152019.jpeg",
    "img-web/20250424_110853.jpeg",
    "img-web/20250511_141407.jpeg",
    "img-web/IMG_20250616_184556_675.webp",
    "img-web/20250430_131921.jpeg",
    "img-web/20250507_132856.jpeg",
    "img-web/20250617_221521.jpeg",
    "img-web/20250604_150831.jpeg",
    "img-web/192ej19.jpg",
    "img-web/20250507_131000.jpeg",
    "img-web/ghjkñ2180.jpg",
    "img-web/20250617_221433.jpeg",
    "img-web/Love Live! School idol project ED Full ⁄『μ's - Kitto Seishun ga Kikoeru』⁄【AMV Lyrics】 (720p_24fps_H264-128kbit_AAC).mp4",
    "img-web/ay7dyas7d.jpg",
    "img-web/utena.jpg",
    "img-web/20250617_231126.jpeg",
    "img-web/20250430_121425.jpeg",
    "img-web/20250608_153142.jpeg",
    "img-web/20250525_132031.jpeg",
    "img-web/20250507_145044.jpeg",
    "img-web/20250507_120001.jpeg",
    "img-web/Screenshot_20250531_152637_Music Player - DDMusic.jpg",
    "img-web/20250507_172622.jpeg",
    "img-web/JKLDAS9D.jpg",
    "img-web/20250430_123434.jpeg",
    "img-web/20250608_142143.jpeg",
    "img-web/20250424_193714.jpeg",
    "img-web/20250430_114602.jpeg",
    "img-web/20250430_133822.jpeg",
    "img-web/04.jpeg",
    "img-web/20250617_222819.jpeg",
    "img-web/Screenshot_20240616_152343_Instagram.jpg",
    "img-web/dgkp664-f3a6a5cc-895b-4746-9869-929c9a1ae160.jpg",
    "img-web/20250430_132233.jpeg",
    "img-web/20250430_132031.jpg",
    "img-web/1dk12d9129d.jpg",
    "img-web/Screenshot_20250503_101032_Bumble.jpg",
    "img-web/20250424_111405.jpeg",
    "img-web/20250604_123426.jpeg",
    "img-web/20250614_223716.jpeg",
    "img-web/20250525_131735.jpeg",
    "img-web/20250525_134110.jpeg",
    "img-web/1234567.jpg",
    "img-web/Screenshot_20240917_175407_Gmail.jpg",
    "img-web/20250608_131637.jpeg",
    "img-web/Screenshot_20241121_143017_Instagram.jpg",
    "img-web/20250609_132244.jpeg",
    "img-web/20250605_141618.jpeg",
    "img-web/vlcsnap-2024-02-01-22h53m14s265.png",
    "img-web/20250503_113130.jpg",
    "img-web/20250602_210616.jpeg",
    "img-web/20250529_225108.jpeg",
    "img-web/20250423_152013.jpeg",
    "img-web/Screenshot_20250623_114203_Google.jpg",
    "img-web/20250507_111005.jpeg",
    "img-web/20250424_111608.jpeg",
    "img-web/20250617_223843.jpeg",
    "img-web/edasd.jpg",
    "img-web/192iw912i9w.jpg",
    "img-web/20250602_204301.jpeg",
    "img-web/1687641499762.jpg",
    "img-web/20250511_171005.jpeg",
    "img-web/20250507_154435.jpeg",
    "img-web/20250430_123513.jpg",
    "img-web/20250507_112605.jpeg",
    "img-web/20250417_130259.jpeg",
    "img-web/20250601_112531.jpeg",
    "img-web/20250525_124254.jpeg",
    "img-web/Screenshot_20250626_113024_Instagram.jpg",
    "img-web/20250430_134715.jpeg",
    "img-web/20250507_160613.jpeg",
    "img-web/20250529_225132.jpeg",
    "img-web/20250531_180137.jpeg",
    "img-web/20250430_121147.jpeg",
    "img-web/Screenshot_20250526_153256_Instagram.jpg",
    "img-web/20250617_212959.jpeg",
    "img-web/20250429_135902.jpeg",
    "img-web/20250416_160423.jpeg",
    "img-web/asokdoaskdoask.jpg",
    "img-web/saikano.jpg",
    "img-web/456661tfex7wv7t9.jpg",
    "img-web/20250430_121405.jpeg",
    "img-web/vlcsnap-2024-02-10-17h40m26s367.png",
    "img-web/dais12912.jpg",
    "img-web/vlcsnap-2023-11-17-14h10m03s424.png",
    "img-web/20250609_144114.jpeg",
    "img-web/20250507_140933.jpeg",
    "img-web/20250424_121007.jpeg",
    "img-web/Screenshot_20250117_075821_Instagram.jpg",
    "img-web/20250504_192851.jpg",
    "img-web/f73875e83f232c6c624ec7dbc827789e.jpg",
    "img-web/i love not using the physical image of my body.jpg",
    "img-web/20250608_133558.jpeg",
    "img-web/oasdkfoas.jpg",
    "img-web/20250430_194342.jpg",
    "img-web/20250415_171412.jpeg",
    "img-web/20250430_133751.jpeg",
    "img-web/20250424_110833.jpeg",
    "img-web/47535b225jq80n7.gif",
    "img-web/pokemon craft leaf.png",
    "img-web/digicha.jpg",
    "img-web/20250507_105929.jpeg",
    "img-web/254304.jpeg",
    "img-web/20250430_142350.jpeg",
    "img-web/20250525_193748.jpeg",
    "img-web/matapacos1.jpg",
    "img-web/20250525_145711.jpeg",
    "img-web/1'21'221.jpg",
    "img-web/20250606_163132.jpeg",
    "img-web/1ks912ks.jpg",
    "img-web/20250507_150420.jpeg",
    "img-web/20250507_171516.jpeg",
    "img-web/Screenshot_20250501_202250_Instagram.jpg",
    "img-web/Screenshot_20250311_195006_WhatsApp.jpg",
    "img-web/20250507_132748.jpeg",
    "img-web/20250430_123503.jpg",
    "img-web/20250416_165227.jpeg",
    "img-web/vlcsnap-2024-02-10-17h40m14s355.png",
    "img-web/20250525_132315.jpeg",
    "img-web/20250511_161511.jpeg",
    "img-web/vlcsnap-2024-02-13-22h16m01s867.png",
    "img-web/20250430_143255.jpeg",
    "img-web/kkoko.jpg",
    "img-web/anime-gun-2.jpg",
    "img-web/20250525_154602.jpeg",
    "img-web/20250525_155013.jpeg",
    "img-web/20250430_120901.jpeg",
    "img-web/20250525_142955.jpeg",
    "img-web/20250608_143732.jpeg",
    "img-web/214136b14cf54baee156f7356ab21709.jpg",
    "img-web/20250525_141103.jpeg",
    "img-web/98YHUJOIJU.jpg",
    "img-web/da7edy.jpg",
    "img-web/20250417_121648.jpeg",
    "img-web/20250507_165241.jpeg",
    "img-web/Screenshot_20250607_225529_Instagram.jpg",
    "img-web/20250412_174111.jpeg",
    "img-web/20250617_224827.jpeg",
    "img-web/kasodkfsas.jpg",
    "img-web/adkofaos.jpg",
    "img-web/20250430_134831.jpeg",
    "img-web/Screenshot_20250211_111125_Instagram.jpg",
    "img-web/20250511_143728.jpeg",
    "img-web/utenavideo.mp4",
    "img-web/tyuio789.jpg",
    "img-web/20250501_162255.jpeg",
    "img-web/20250601_112603.jpeg",
    "img-web/20250507_145950.jpeg",
    "img-web/1ab796e8eaeba7962301817b47e670f1.jpg",
    "img-web/9js9ajdsa.jpg",
    "img-web/6789th78i9k.jpg",
    "img-web/20250430_123448.jpg",
    "img-web/Screenshot_20250531_125854_Google.jpg",
    "img-web/GIO789.jpg",
    "img-web/20250528_182917.jpeg",
    "img-web/20250420_180936.jpeg",
    "img-web/219kd9qw.jpg",
    "img-web/20250430_123423.jpeg",
    "img-web/20250601_112654.jpeg",
    "img-web/matapacos2.jpg",
    "img-web/20250507_142942.jpeg",
    "img-web/0987654.jpg",
    "img-web/20250430_120130.jpeg",
    "img-web/20250423_153818.jpeg",
    "img-web/Screenshot_20250507_173614_Instagram.jpg",
    "img-web/chanpotei synthv4.jfif",
    "img-web/sdhjk293jk.jpg",
    "img-web/0W1OW012O0.jpg",
    "img-web/20250423_151034.jpeg",
    "img-web/1bed7798e70a839e9d99359be5900a0f.png",
    "img-web/OKODSAKFOSD.jpg",
    "img-web/20250507_171633.jpeg",
    "img-web/20250604_150236.jpeg",
    "img-web/20250507_145946.jpeg",
    "img-web/20250608_133406.jpeg",
    "img-web/Screenshot_20250620_151256_Gmail.jpg",
    "img-web/20250608_141938.jpeg",
    "img-web/20250615_001626.jpeg",
    "img-web/20250430_123529.jpg",
    "img-web/Screenshot_20250605_145616_Shazam.jpg",
    "img-web/DFGHJK5678OP.jpg",
    "img-web/oasdfoas.jpg",
    "img-web/18281281.jpg",
    "img-web/fghjklñ.jpg",
    "img-web/20250515_195305.jpeg",
    "img-web/20250602_235113.jpeg",
    "img-web/vlcsnap-2023-10-23-14h44m19s868.png",
    "img-web/20250430_123717.jpg",
    "img-web/yui97yuió.jpg",
    "img-web/20250417_124407.jpeg",
    "img-web/Screenshot_20240915_010120_Instagram.jpg",
    "img-web/20250424_111310.jpeg",
    "img-web/20250430_121023.jpeg",
    "img-web/1932 Japanese Pictorial Map.jpg",
    "img-web/20250430_132020.jpg",
    "img-web/tyuiopásdf7132.jpg",
    "img-web/20250430_142327.jpeg",
    "img-web/20250525_132421.jpeg",
    "img-web/fgk6yuo.jpg",
    "img-web/papago_1748408231964.jpg",
    "img-web/ugaim_gun-1-790x500.jpg",
    "img-web/20250529_225040.jpeg",
    "img-web/ADFAOSDJ.jpg",
    "img-web/20250525_132026.jpeg",
    "img-web/39833e1c4788d55ba77e3a7d1513780845a6b78c.jpg",
    "img-web/20250613_114449.jpeg",
    "img-web/9QW9AKD.jpg",
    "img-web/fgjk678o.jpg",
    "img-web/20250608_131456.jpeg",
    "img-web/S1S2KS012KS01.jpg",
    "img-web/20250507_191723.jpeg",
    "img-web/20250507_132816.jpeg",
    "img-web/20250507_161127.jpeg",
    "img-web/Screen Recording 2025-05-06 at 9.15.37 PM.mov",
    "img-web/20250412_131650.jpeg",
    "img-web/skkdoasdkf.jpg",
    "img-web/20250430_195413.jpeg",
    "img-web/Screenshot_20250407_222610_Gmail.jpg",
    "img-web/21edqwefghj.jpg",
    "img-web/28576077_1034116143407570_1914966631208930617_n.jpg",
    "img-web/20250430_121734.jpeg",
    "img-web/20250608_134102.jpeg",
    "img-web/vbnjklñ{121.jpg",
    "img-web/Screenshot_20240809_084515_Instagram.jpg",
    "img-web/TUIOP126789.jpg",
    "img-web/20250525_133406.heic",
    "img-web/20250525_132320.jpeg",
    "img-web/Screenshot_20240625_211302_YouTube.jpg",
    "img-web/adsk13.jpg",
    "img-web/20250430_132039.jpg",
    "img-web/Screenshot_20250529_131322_Bandcamp.jpg",
    "img-web/iuhyhujkluhjm.jpg",
    "img-web/ASKDFPAS.jpg",
    "img-web/apsdlfapsl.jpg",
    "img-web/Screenshot_20250323_102417_Phone.jpg",
    "img-web/20250423_151037.jpeg",
    "img-web/UIO12S.jpg",
    "img-web/20250412_131646.jpeg",
    "img-web/digicharat.jpg",
    "img-web/20250507_154440.jpeg",
    "img-web/20250507_121540.jpeg",
    "img-web/1212uheh1.jpg",
    "img-web/Screenshot_20250503_224153_AnkiDroid.jpg",
    "img-web/kapska.jpg",
    "img-web/20250507_160723.jpeg",
    "img-web/WJ8QJ8 2.jpg",
    "img-web/2sawsa.jpg",
    "img-web/7has9as.jpg",
    "img-web/876532.jpg",
    "img-web/20250430_120148.jpeg",
    "img-web/20250627_225303.jpg",
    "img-web/7890'32KRFUD.jpg",
    "img-web/2713u12.jpg",
    "img-web/papago_1748408304119.jpg",
    "img-web/20250507_143014.jpeg",
    "img-web/20250613_223111.jpeg",
    "img-web/20250525_133419.jpeg",
    "img-web/sdifisad.jpg",
    "img-web/jdasjda9s.jpg",
    "img-web/129js.jpg",
    "img-web/1714912323480.jpg",
    "img-web/Screenshot_20250614_223157_Google.jpg",
    "img-web/20250509_115658.jpg",
    "img-web/hjklñ7890.jpg",
    "img-web/20250429_110402.jpeg",
    "img-web/i91i291.jpg",
    "img-web/12s9kw1d.jpg",
    "img-web/Screenshot_20240207_180243_Instagram.jpg",
    "img-web/FGHJK67890'.jpg",
    "img-web/20250525_154953.jpeg",
    "img-web/20250613_114743.jpeg",
    "img-web/bafkreiesjkeygdz67vbqyvh4pxlzitobp34dfavv4b62lvrjusznecjfwi.jpg",
    "img-web/20250603_102321.jpeg",
    "img-web/ASDFOAKO.jpg",
    "img-web/20250525_154729.jpeg",
    "img-web/20250430_120703.jpeg",
    "img-web/129hhh.jpg",
    "img-web/20250416_160708.jpeg",
    "img-web/20250503_163520.jpeg",
    "img-web/20250507_160703.jpeg",
    "img-web/AYUIOP1829.jpg",
    "img-web/Screenshot_20250602_204202_Google.jpg",
    "img-web/20250529_225130.jpeg",
    "img-web/20250419_134240.jpeg",
    "img-web/123457sdfgh.jpg",
    "img-web/ALSPD.jpg",
    "img-web/lux16enjs2ha1.png",
    "img-web/20250507_172712.jpeg",
    "img-web/20250430_133945.jpeg",
    "img-web/408725pdegkhk9i8.gif",
    "img-web/gundam amuro.jpg",
    "img-web/SDFASDFASD.jpg",
    "img-web/WJ8QJ8 1.jpg",
    "img-web/karekano.jpg",
    "img-web/ASDASDOASKODKAO.jpg",
    "img-web/20250507_170056.jpeg",
    "img-web/A9SDA9S.jpg",
    "img-web/20250529_225059.jpeg",
    "img-web/CVBNM,.jpg",
    "img-web/20250430_132315.jpeg",
    "img-web/20250617_220502.jpeg",
    "img-web/20250608_135322.jpeg",
    "img-web/12-daikichiyama-observation-deck.jpg",
    "img-web/vlcsnap-2024-08-29-21h56m34s356.png",
    "img-web/close up.bmp",
    "img-web/20250430_123457.jpeg",
    "img-web/20250430_123142.jpeg",
    "img-web/asdfsfgsrsgsw.jpg",
    "img-web/20250507_112056.jpeg",
    "img-web/20250507_112955.jpeg",
    "img-web/20250430_123545.jpeg",
    "img-web/2888323mp5t2mk9np.jpg",
    "img-web/ADLPFLASPD.jpg",
    "img-web/20250507_171651.jpeg",
    "img-web/ASDFAS.jpg",
    "img-web/Screenshot_20250603_000556_Chrome.jpg",
    "img-web/20191001_110311.jpg",
    "img-web/12kdo12d.jpg",
    "img-web/20250430_113721.jpeg",
    "img-web/Screenshot_20250602_155047_YouTube.jpg",
    "img-web/OAKSDKFOAS.jpg",
    "img-web/1IE291I2E912.jpg",
    "img-web/20250617_213330.jpeg",
    "img-web/Untitled-1.jpg",
    "img-web/728u9iokas.jpg",
    "img-web/12uhijoko1e28.jpg",
    "img-web/20250430_123513.jpeg",
    "img-web/20250613_114739.jpeg",
    "img-web/1212w12sssa.jpg",
    "img-web/20250430_120000.jpeg",
    "img-web/20250507_105946.jpeg",
    "img-web/890'21EHRAD.jpg",
    "img-web/20250525_154250.jpeg",
    "img-web/20250614_204145.jpeg",
    "img-web/Screenshot_20250608_200705_Music Player - DDMusic.jpg",
    "img-web/20200214_150848.jpg",
    "img-web/20250507_170112.jpeg",
    "img-web/20250609_212431.jpeg",
    "img-web/´pouygtyuio.jpg",
    "img-web/UJKOLPAWEF9.jpg",
    "img-web/890'2e1kd.jpg",
    "img-web/56789hjk.jpg",
    "img-web/kw0qk0qwis011.jpg",
    "img-web/yuix6789.jpg",
    "img-web/20250503_112659.jpeg",
    "img-web/20250507_121536.jpeg",
    "img-web/20250430_123529.jpeg",
    "img-web/20250613_223130.jpeg",
    "img-web/Screenshot_20240124_161329_Instagram.jpg",
    "img-web/S1'2S1'2LS'1.jpg",
    "img-web/20250525_181624.jpeg",
    "img-web/20250525_124345.jpeg",
    "img-web/SKAOKSOAKDSO.jpg",
    "img-web/Screenshot 2025-05-06 at 9.11.04 PM.png",
    "img-web/20250507_171406.jpeg",
    "img-web/ASDKFASKD9FA.jpg",
    "img-web/20250430_132002.jpg",
    "img-web/85b568b323f55974155ef596c2cef472.jpg",
    "img-web/9da9a9.jpg",
    "img-web/20250430_134757.jpeg",
    "img-web/20250430_144510.jpeg",
    "img-web/20250628_083143.jpeg",
    "img-web/20250507_135830.jpeg",
    "img-web/HJKLEDZ89.jpg",
    "img-web/ghjkdtyuow.jpg",
    "img-web/20250511_160748.jpeg",
    "img-web/asda76s789a0ps.jpg",
    "img-web/ghjklñ318d9.jpg",
    "img-web/dokuro.jpg",
    "img-web/789ASD9.jpg",
    "img-web/20250608_140110.jpeg",
    "img-web/20250429_110907.jpeg",
    "img-web/Screenshot_20250407_233750_Clock.jpg",
    "img-web/09877uiopo.jpg",
    "img-web/Screenshot_20250528_074952_Calculator.jpg",
    "img-web/asdfoaksod.jpg",
    "img-web/20250430_142630.jpeg",
    "img-web/ADAPKDSO.jpg",
    "img-web/20250608_140106.jpeg",
    "img-web/20250608_135006.jpeg",
    "img-web/asdokaoifj.jpg",
    "img-web/Opera Snapshot_2025-09-13_223127_www.instagram.com.png",
    "img-web/fghjas678.jpg",
    "img-web/20250430_132031.jpeg",
    "img-web/20250618_105805.jpeg",
    "img-web/Screenshot_20250531_200302_Shazam.jpg",
    "img-web/20250416_182540.jpeg",
    "img-web/ASKDOAKSODKF.jpg",
    "img-web/20250507_113719.jpeg",
    "img-web/Screenshot_20250608_202422_Music Player - DDMusic.jpg",
    "img-web/PSV6K2F.jpeg",
    "img-web/Screenshot 2025-04-22 at 9.30.40 PM.png",
    "img-web/dij23o2.jpg",
    "img-web/567890GHJKL.jpg",
    "img-web/ajdiifj.jpg",
    "img-web/Screenshot_20250601_234112_Instagram.jpg",
    "img-web/20250617_214139.jpeg",
    "img-web/513122fxkl98buqt.gif",
    "img-web/20250525_154948.jpeg",
    "img-web/iuhytf.jpg",
    "img-web/20250423_151718.jpeg",
    "img-web/d9sak9dfkas.jpg",
    "img-web/AIDJFAISD.jpg",
    "img-web/Screenshot_20250623_220446_Instagram.jpg",
    "img-web/20250516_084242.jpeg",
    "img-web/bon 3776.png",
    "img-web/Tsai ming-liang The hole.jpg",
    "img-web/129s9129sj.jpg",
    "img-web/20250417_113127.jpeg",
    "img-web/20250504_121120.jpeg",
    "img-web/20250507_122029.jpeg",
    "img-web/vlcsnap-2024-02-12-21h12m53s415.png",
    "img-web/20250430_150915.jpeg",
    "img-web/9i9iawe.jpg",
    "img-web/pdfCuponPago.pdf",
    "img-web/karekano4.jpg",
    "img-web/where's my friend's house kiorastami.jpg",
    "img-web/20250429_135902.jpg",
    "img-web/ASDF112.jpg",
    "img-web/20250529_225032.jpeg",
    "img-web/s21ksk012.jpg",
    "img-web/SAOSKAO.jpg",
    "img-web/91039f0393c492a3402139556afd2a98.498x498x1.jpg",
    "img-web/20250430_134746.jpeg",
    "img-web/yokohama kaidashi kikou3.jpg",
    "img-web/chise2.jpeg",
    "img-web/asdokasod.jpg",
    "img-web/20250611_153433.jpeg",
    "img-web/20250415_183404.jpeg",
    "img-web/au89fu329fik23.jpg",
    "img-web/20250525_132042.jpeg",
    "img-web/20250507_140921.jpeg",
    "img-web/20250519_004215.jpg",
    "img-web/20250430_122651.jpeg",
    "img-web/219jd9j219dj12.jpg",
    "img-web/o9pihqtlok381.jpg",
    "img-web/20250617_224510.jpeg",
    "img-web/20250525_140756.jpeg",
    "img-web/girls last tour.jpg",
    "img-web/20250528_182924.jpeg",
    "img-web/20250525_141002.jpeg",
    "img-web/oskodkaos.jpg",
    "img-web/20250430_152011.jpeg",
    "img-web/yokohama kaidashi kikou2.jpg",
    "img-web/219j91j1.jpg",
    "img-web/20250507_131008.jpeg",
    "img-web/Screenshot 2025-04-12 at 2.50.46 AM.png",
    "img-web/Screenshot_20240601_200354_Instagram.jpg",
    "img-web/ASODKAOS.jpg",
    "img-web/98u129jas44.jpg",
    "img-web/20250525_125247.jpeg",
    "img-web/20250503_113130.jpeg",
    "img-web/20250430_134814.jpeg",
    "img-web/20250416_165218.jpeg",
    "img-web/ASDASDA.jpg",
    "img-web/20250601_183248.jpeg",
    "img-web/01201l2.jpg",
    "img-web/tumblr_60caef4ddb95cec01efef974602dcc39_3b7aa2e9_1280.jpg",
    "img-web/hjkl890.jpg",
    "img-web/20250520_004634.jpeg",
    "img-web/TYUIOA382R.jpg",
    "img-web/123449812.jpg",
    "img-web/aspkdpask.jpg",
    "img-web/ASDFASDO.jpg",
    "img-web/20250613_114437.jpeg",
    "img-web/20250608_134446.jpeg",
    "img-web/20250608_153202.jpeg",
    "img-web/20250430_113706.jpeg",
    "img-web/FIJFJSFI.jpg",
    "img-web/20250501_162342.jpeg",
    "img-web/20250608_140029.jpeg",
    "img-web/20250430_113839.jpeg",
    "img-web/20250430_113655.jpeg",
    "img-web/210iw9qsk.jpg",
    "img-web/20250511_153500.jpeg",
    "img-web/7890'ehjfz.jpg",
    "img-web/1638594960389.png",
    "img-web/20250430_130532.jpeg",
    "img-web/20250507_122038.jpeg",
    "img-web/20250617_215113.jpeg",
    "img-web/20250412_131640.jpeg",
    "img-web/gj6789dfgh.jpg",
    "img-web/KAISKIAS.jpg",
    "img-web/20250430_123545.jpg",
    "img-web/2966574he8j4nykbs.png",
    "img-web/20250507_122043.jpeg",
    "img-web/20250430_123559.jpeg",
    "img-web/20250430_115938.jpeg",
    "img-web/Screenshot_20250622_211734_Google.jpg",
    "img-web/dskkdokdo.jpg",
    "img-web/1675231075313.png",
    "img-web/20250608_143624.jpg",
    "img-web/Screenshot_20240625_192104_Google.jpg",
    "img-web/yokohama kaidashi kikou1.jpg",
    "img-web/mona.png",
    "img-web/girls not slaves.jpg",
    "img-web/219j91j2.jpg",
    "img-web/20250430_132020.jpeg",
    "img-web/20250608_122947.jpeg",
    "img-web/20250507_150852.jpeg",
    "img-web/20250605_084716.jpeg",
    "img-web/Screenshot 2025-05-06 at 9.13.25 PM.png",
    "img-web/20250529_230617.jpeg",
    "img-web/ASDOKFAOSD.jpg",
    "img-web/1691954381048.png",
    "img-web/20250618_122458.jpeg",
    "img-web/Screenshot 2025-08-17 at 8.40.11 AM.png",
    "img-web/12e23fq3fqr.jpg",
    "img-web/20250608_173159.jpeg",
    "img-web/Screenshot_20250602_182503_Music Player - DDMusic.jpg",
];

const images = document.querySelectorAll('.random-image');

function assignRandomImages() {
    images.forEach(img => {
        const randomIndex = Math.floor(Math.random() * srcArray.length);
        img.src = srcArray[randomIndex];
        
        // Asignar clase aleatoria (img1 a img7)
        const randomClass = 'img' + (1 + Math.floor(Math.random() * 7));
        img.className = 'random-image ' + randomClass;
        
        // Altura máxima específica para cada clase
        const maxHeights = {
            'img1': '80px',
            'img2': '90px', 
            'img3': '100px',
            'img4': '110px',
            'img5': '70px',
            'img6': '150px', // Altura específica para img6
            'img7': '200px'  // Altura específica para img7
        };
        
        img.style.maxHeight = maxHeights[randomClass];
        img.style.height = 'auto';
    });
}

window.addEventListener('DOMContentLoaded', assignRandomImages);

// VIDEOS RANDOM
 const videoArray = [
            "videos/21st century music.mov",
            "videos/tetogoogleearth.mov",
            "videos/Image to ASCII_ Free ASCII Art Converter - Opera 2025-03-03 21-54-48.mp4",
            "videos/6CE7AC38-5D9F-4BBE-86BF-72F76BE9697F.mp4",
            "videos/Screen Recording 2025-09-04 at 8.46.25 PM.mov",
            "videos/WhatsApp Video 2025-05-01 at 14.38.41.mp4",
            "videos/WhatsApp Video 2025-05-13 at 07.35.41.mp4",
            "videos/pc poem.mov",
            "videos/20250605_190444.mp4",
            "videos/20250423_160939.mp4",
            "videos/20250430_142444.mp4",
            "videos/20250430_125043.mp4",
            "videos/WhatsApp Video 2025-09-14 at 15.55.14.mp4",
            "videos/Screen_Recording_20250720_222416_YouTube.mp4",
            "videos/Screen_Recording_20250713_212639_Sketchbook.mp4",
            "videos/WhatsApp Video 2025-05-01 at 14.38.41.mp4",
            "videos/WhatsApp Video 2025-09-23 at 15.43.49 (1).mp4",
            "videos/WhatsApp Video 2025-09-23 at 15.43.36.mp4",
            "videos/20240815_175111.mp4",
            "videos/VID_20230709_171443.mp4",
            "videos/Love Live! School idol project ED Full ⁄『μ's - Kitto Seishun ga Kikoeru』⁄【AMV Lyrics】 (720p_24fps_H264-128kbit_AAC).mp4",
            "videos/Screen Recording 2025-05-06 at 9.15.37 PM.mp4",
        ];

            const maxHeights = {
            'vid1': '150px',
            'vid2': '300px',
            'vid3': '300px'
            };

function randomizeVideos() {
  const videoElements = document.querySelectorAll('video');
  videoElements.forEach(video => {
    // asigna video random
    const randomIndex = Math.floor(Math.random() * videoArray.length);
    video.src = videoArray[randomIndex];
    video.load();

    // asigna tamaños según la clase
    const classes = video.classList; 
    classes.forEach(c => {
      if (maxHeights[c]) {
        video.style.maxHeight = maxHeights[c];
        video.style.height = 'auto';
      }
    });
  });
}

window.addEventListener('DOMContentLoaded', () => {
    assignRandomImages(); 
    randomizeVideos();    
});




// TEXTO RANDOM
        // title

        const titleList = [
            'stop sexualizing my comfort characters',
            'one last honest song',
            'yuri simulation',
            'yuribait',
            'transfems should be allowed to continue watching videoessays on american mcgees alice instead of looking for a job',
            'friendship hack',
            'i wish yuri was real',
            'emotional eating',
            'tech rider',
            'vr chat',
            'the best days of kasane teto',
            'omega 3',
            'these are our hands holding while we gaze the end of the internet',
            'parasocial gf',
            'those like 5 months when i unironically listened to bad gyal xd',
            'loser older sister'
            ];

       let titleIndex = Math.floor(Math.random() * titleList.length);
        console.log(titleList[titleIndex]);
        $("#title").html(titleList[titleIndex]);

        // day

        const dayList = [
            'today',
            '今日',
            '',
            '',
            '',
            '',
            '',
            '',
            '',
            '',
            'lol',
            'this year',
            'this month',
            ];

            let dayIndex = Math.floor(Math.random() * dayList.length);
            console.log(dayList[dayIndex]);
            $("#day").html(dayList[dayIndex]);

        // text1

            const textoneList = [
            "you hide your face under the sky",
            "she's so cute, so very cute",
            "you're late too soon",
            "if you come late just tell me",
            "i still lie",
            "so goodbye",

            "i knew you were already sure",
            "i had already gaslighted you in my head",

            "our voices connected",
            "isn't it true?",

            "in this world where it's so hot",

            "you should try harder to understand a girl's feelings",

            "girls can be very cruel",

            "we can't see dms",
            "fighting over a video essay",

            "timotei timotei",

            "things to cancel, deposits to make, the rent",
            "are you sure you want to pay it this month?",

            "just another one of your friends",
            "wait, i'll make you see one day",
            "that it was all worth it",

            "who should i waste my life on now?",
            
            "it's easier to be you",
            "parasocial girlfriend",
            "i like you much more now",

            "pearl earrings",
            "no one wants to touch you if you're failing",
            "all the sports you played",
            "did they make you the girl you are or not?",
            "until what age can i keep being [saying i'm] a girl?",
            "i don't have much left",
            "will i keep being the same as before?",

            "you wish you weren't",
            "watching the same television",

            "in the sky we eat vegan cakes",
            "we have a lot of fun",
            "we make music for tsunderes",
            "with a maxi skirt/",

            "the smell of youth is dizzying",

            "lopram quetiapine",
            "will i keep being the same as before?",
            "you wish you weren't",

            "being an offline girl",
            "who walks around",

            "i want to meet people with a good heart",
            "and if it happens again?",

            "i was waiting in the bathroom",
            "a sign",
            "the tsundere is over",

            "is it bad that i want to be your daughter?",

            "cute girls doing cute things",

            "i still like pretty lights",
            "the girl's girls",
            "i still like pretty looks",
            "so bye bye to my boyfriend",

            "maxi skirt",

            "good girl, good girl",
            "separate me from my friends",

            "moeblob",

            "how much longer can we be together",
            "it's the course of life",

            "and you're the one by my side",

            "finally our youth begins",

            "i want to trust this feeling",
            "maybe no one is watching us",
            "maybe no one supports us",

            "touching grass is enough",

            "music for tsunderes",

            "yuri telepathy",

            "this is not how a girl's thoughts work",

            "a girl's feelings",
            "who can't admit she's a lesbian",

            "ghost in the shell voices?",

            "Anthïte battle angel",

            "growing up is becoming your own Mona Xina",
            "become your own Mona Xina",

            "Femcelcore / femcel cunt",
            "friend we changed the sky",

            "Ki3ro pronounce their names correctly",

            "in the sky we eat vegan cakes",

            "it's not something that bothers me",
            "we can always go out again",
            "but it's still kind of sad",

            "we have a lot of fun",
            "i want to do it again",

            "i can tell you but today, because of me, many things are happening",

            "watching the same television",
            "fight! sometimes your mood is strange for me",
            "god! thank you so much! i got a real friend!",

            "this band will last forever",
            "and i will take many more photos with them",

            "i don't want this band to ever end",

            "i killed myself in the dream to stop dreaming",

            "MEGA CUTE MEGA CUTIE MEGA CUTE",
            "(later with hey! from Mona Xina offbeat)",

            "i will never betray the blue sky",
            "don't forget to give it a chance",

            "i want to be able to remember their names this time",
            "finally our youth can begin",
            "pride and general anime culture: how to be left out",

            "there is indeed an archaeology involved in this research",

            "the inaccessible: the images that can't be loaded"
        ];

            let textoneIndex = Math.floor(Math.random() * textoneList.length);
            console.log(textoneList[textoneIndex]);
            $("#textone").html(textoneList[textoneIndex]);

        // i-think

            const iThinkList = [
            "i think",
            "i think",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
            ];

            let iThinkIndex = Math.floor(Math.random() * iThinkList.length);
            console.log(iThinkList[iThinkIndex]);
            $("#ithink").html(iThinkList[iThinkIndex]);


        // thinkrandom

            const thinkrandomList = [
            "maybe some aren't pros",
            "but now i have my own voice",
            "i'll also be a vocaloid",
            "my dream will come true",
            "i want to sing them beautiful songs",
            "from the bottom of my heart",
            "i want to sing so many songs",
            "i want this joy of singing",
            "to reach everyone's heart!",
            "you're really silly",

            "even if my wings don't grow",
            "all my effort has been real",

            "was it because we wanted to fight against the passage of time?",
            "we were scared of becoming adults",
            "we wanted to stay girls...",
            "it was to show that we had really been here",
            "we wanted to shout it to the world",
            "that we had really been here.",

            "we were all girls back then",
            "it's scary to become an adult",
            "i've lived all these years.",
            "without ever making a decision",
            "i couldn't become an eternal maiden",
            "nor could i go to another world",
            "i stayed here",
            "never touch another",
            "never be embraced by another",
            "yet, i'm still here",
            "because i refused to choose a sex",
            "so that future maidens",
            "won't do what i did",
            "i understand...",
            "so becoming an adult is a lonely thing",

            "what were you thinking about",
            "about something that wasn't you",

            "it's not that night i want to recover",
            "it's those warm afternoons.",
            "the gentle hand",
            "that held me while we walked.",
            "but Nee-san...",
            "one day i will become a man",
            "then it will be my turn to hold",
            "Nee-san in my arms",
            "so strong, so strong",
            "as much as i can",
            "tastes the same as hers",

            "the test of a world",
            "that will never be destroyed",

            "manifesting someone who stays",

            "things look cuter from afar",
            "a red flag that bent",

            "i'm going to post a story for us",

            "i want to see you well",
            "i want to see you better",
            "i want to see your real face",
            "with some sun burning our faces",

            "a princess was born",
            "i want to see you now",
            "and be by your side",
            "what do you like",
            "what do you need",
            "sorry for not giving you something better",
            "the world changed",
            "when i heard your voice",
            "my feelings won't be able to",
            "reach you with this song",

            "i'll give you the nicest clothes",
            "what future are you waiting for",

            "my girlfriend is coming to see me",

            "my friends have to remind me via dm",
            "my friends have to remind me from afar",
            "these fake voices have to remind me",
            "because in reality no one would tell me",
            "push yourself!!! go go it's worth it!!!",

            "quick i want to tell the world",
            "for you, for me",

            "i don't drink anymore",

            "i'll gather our last pieces",
            "you've taken another step",

            "my youth would end so soon",
            "you hate me now",
            "if the boys don't try harder",
            "only a girl can understand how they feel",
            "", "", "", "", "", "", "", "", "", "" 

        ];

         

            let thinkrandomIndex = Math.floor(Math.random() * thinkrandomList.length);
            console.log(thinkrandomList[thinkrandomIndex]);
            $("#thinkrandom").html(thinkrandomList[thinkrandomIndex]);

        // paragraph2
            const paragraph2List = [
                '', '', '', '', '', '', '', '', '', '', // 10 opciones vacías
                "a homepage is a home. which is also a shrine.",

                "connecting beyond notifications",

                "i have been working on a new art project which is enterily web-based, so i have been studying some more html, css and js (this last one is a stretch tbh, i don't really get it and i rely on copying ideas from tutorials and using deepseek).",
                "it's been a bit exhausting BUT so much fun, i really wished i had the time to play around with this more.",
                "i was thinking that one of the reasons that maybe the younger generations are perceived as the one to bring to the table the fresh new ideas is that you just have more time to play around with stuff to begin with though this is wildly too simple tbh nvm",
                "maybe it's as simple as that.",

                "i have also started to move my art website (which was on wix lol) to visual studio code to hopefully have it soon on neocities too.",
                "and i have been wondering, is it possible for these diy approaches to the internet really a viable alternative?",
                "i remember being a teen going to someone's blog or site to get updated on their life.",
                "now i don't really do that myself, would we really be able to reject convenience and connect with each other beyond notifications?",
                "maybe the only way to connect more with others is to connect with less people?",

                "please god don't make learn fuckin python",

                "you know having someone materially support you to create art is great but it kinda fucked me up.",
                "i have grown so tired and so accostumed to no one giving af about what i do that i just thought well this art thing might just be a whim of mine so whatever i should just get a full time job in whatever and there is no loss.",
                "but when people support you kinda feel like oooo wait maybe there is value on me doing my shit and maybe i should kinda push it and keep working on it bc if people are willing to go so far to economically support you for you to keep doing it??",
                "so now i'm thinking fuck maybe i should keep some time for myself to do art and try and create community and connection through even if it's slow and painful and will keep me in a miserable economic position for the rest of my life (bc i would be using that my time for that instead of idk getting a stupid IT certification and get a soulless job copying python scripts from chatgpt to help an insurance company grow their revenue until i have fed enough data to an ai model to replace me).",

                "fuck one piece normies fuck the de-subculturization of anime",

                "i was in akihabara a couple of days ago, just before this released, and it helped me made sense of what i experienced there.",
                "don't feel like writing about it, but wanted to leave this here for future reference akiba was never supposed to be a fixed state.",
                "subcultural practices are, in essence, experimental practices !!!!",

                "tanabata wishes",
                "things i noticed on my rewatch of the bamboo leaf raphsody episode from haruhi:",
                "1: haruhi claims that their wishes for tanabata will become true 16 years from then, and considering that it was aired in 2009, that'd ...... 2025",
                "2: i think it's really cute when kyon travels to the past and meets young hahuri, and describes to her how someone in that school would be also be interested in weird stuff just like her (bc it's just her in the future), and that makes her interested.",
                "i think it's cool when you find yourself cool",
                "\"jyuurokunen ka. nagai na\"- yea girl i know",
                "tanabata is on 7th july and, inexplicably, i'll be on my last days on japan by then.",
                "don't really know what to make of it",

                "\"denpa as a radicalization of moe\"",
                "one big reason why i prefer living alone (and why i'm suffering atm because i'm not) is that i don't like people hearing when i listen to music.",
                "especially when i need to blast my fucking denpa",

                "ookina yume- yume suki deshou (2)",
                "me",
                "i don't think i ever got much into haruhi bc i never related with the characters all that much, especially haruhi, probably bc (at least in appearance) she's very opposite to me-- the previous video made me realize that and wanting to rewatch it.",
                "but i don't think it's nice to see yourself as someone who neglects their own dreams",
                "rewatching this and realizing that this verse left a mark in me from my last rewatch",
                "because you do like big dreams don't you? (i vibe more with this translation)",
                "(lol i'm literally here, might as well do a haruhi trip)",

                "ookina yume- yume suki deshou",
                "i'm posting this here to bc i need to be reminded of this constantly (1:15:34): https://youtu.be/Lkf8FzI9hNY?si=Sm0QOj1cR2lqvUsB&t=4536",

                "uji",
                "one thing i got reminded of after visiting toyosato and now uji is how much more representation there is of suburbia in anime.",
                "on the other hand, i have a hard time thinking of anime set in tokyo or in some other major city.",
                "anime makes places feel bigger apparently.",
                "they aren't felt bigger because of being represented bigger: they are experienced bigger'ly through their characters idk this is kind of dumb but just think of some sleepy ass town in your home country and of the people there finding contempt in whatever life has thrown them into.",
                "experiences like seeing 2 teenagers chatting while climbing mount daikichi in their school uniforms at 5pm for whatever reason make me feel sad and kinda lost; primarly bc i'm getting older and i long for those stages when doors felt more open than now; also kinda scared, but that's bc highschoolers have always scared me",
                "i have always been afraid of living on smaller towns, mainly bc of the fomo the supossed oportunities of metropolitan life.",
                "atm i feel i have nothing going in santiago so idk what was i missing out.",
                "everything you need is in the suburbs of your own life",
                "photo of 2 girls in the auditorium of the ex toyosato school",
                "also unrelated but: receiving material support for your creative work, like actual concrete, material support that says \"what you do is valuable, your work is important and i'm going to spend money so you can actually do it\" has been kinda a dissociative experience bc i think i rarely experience being supported in what i do",
                "m3 is a bi-annual market of independent media art, but mostly music.",
                "independent artists, some small labels, a lot of doujin circles.",
                "i don't know why we don't have a m3 in chile.",
                "it tries to paint itself in a way that doens't acknowledge the precarity of chilean music industry.",
                "on the other hand, m3 completely embraces japan's diy music output.",
                "when we are on a point where so much more music is being made and recorded than ever in history, a self-organized market of self-releases could be the most important part of a music scene",
                "this is not a [something-in-japan=good] situation btw",
                "the sooner your independent label realizes it is just a doujin circle, the better",
                "(edit: i later realized that i fw m3 in particular bc it condenses a lot of (sometimes very niche) music i personally find very appealing. idk if i'd feel the same in a diy market in chile)",

                "ohanami",
                "not really into writing reviews, on myanimelist i have probably the only two i have published about anything, one for the gunslinger girl manga and other for the ohanami special from digi charat.",
                "not even the main show, just the special, and ONLY bc of the second episode.",
                "honestly just go read the review if you want my thoughts (i think it's like the only one it has) but what i wanted to say is that i watched it before coming here and dude every time i went to hanami'ing i remembered the fuckin insert song at the end and started hummimg and crying while watching the sakura trees it was actually kinda sad",
                "i particularly like the part when they sing something like",
                "now i realize",
                "you were always looking after me",

                "yume no naka e",
                "i actually had never watched the esquemas juveniles mv until now so i have to ask why every shot in the intro felt like they were stabbing my heart",

                "so i have been watching digi charat",
                "and one thing that i really liked was how it kinda embraced the whole 2000 paranoia",
                "so just so you know this is literally me",
                "i always feel like the music on this one takes itself WAY too seriously like, you had a nice christmas party and had a lot of fun?",
                "that's cool but then why are u singing like if this was fuking gundam wing or smt",
                "(it's more evident on the OPs but one could argue that making this kinda light-hearted comedy through traditional animation on the tip of the 2000s was a statement in itself)",

                "last week found a site where you can calculate how many days there are in between two dates, and you can go really wild with it and choose whatever century you want",

                "also last week, found out that 2003 and 2025 share the same calendar dates so you can actually use a 2003 calendar this year.",
                "found out because someone in reddit is using a 2003 YKK calendar and i'm so fucking envious dude",

                "before starting this i used the wayback machine to visit my old blog and see if there were any posts available.",
                "the last remainings are from 2008 i think, the only snapshots available were from when i put it on hiatus",
                "idk but making a blog feels very 2000s",

                "WELCOME!",
                "song so good that i peed myself",
                "dogshit",
                "javascript sucks",
                "yeah",
                "it's actually kinda chill",
                "ok apparently i have a blog now",
                "you know the music is actually like 12 mins long right",
                "hold me baby uki uki lady",
                "btw here is a link to my MAL account: https://myanimelist.net/profile/asukatrans",
                "also you can stay longer if you want to listen to the full thing it's like 12 mins long",
                "hold me baby uki uki lady",
                "i tried looking for more pictures taken chile but i don't have too many? i don't think i go out that much nor see that many people so i don't have much i can take pictures of"
            ];

            let paragraph2Index = Math.floor(Math.random() * paragraph2List.length);
            console.log(paragraph2List[paragraph2Index]);
            $("#paragraph2").html(paragraph2List[paragraph2Index]);

       // mood
const moodList = ["divorced", "estresada...?", "bad", "loser", "poggers", "cold", "gave up bu :p", "actually ok", "no comments", "focused", '"am i allowed to experience this kind of happiness?" -some japanese girl on some random challenge youtube video'];
const moodVal = Math.floor(Math.random() * moodList.length);
console.log(moodList[moodVal]);
$("#mood").html(moodList[moodVal]);

// chat
const chatList = [
  "fab",
  "pup",
  "luci",
  "alt meme account",
  "off",
  "chatting w friends feels like talking to chatgpt fr",
  "no friends connected pien",
  "work",
  "friendtuationship",
];
const chatVal = Math.floor(Math.random() * chatList.length);
console.log(chatList[chatVal]);
$("#chat").html(chatList[chatVal]);

const musicList = [
    'KAIRUI - 哥 (feat.初音ミク)',
    'kęnåi, 261ssh - letters in Soil and Sky',
    'ALICE GAS - FERRARI',
    'Decoded Flows - 哀史 (Aishi)',
    'Maltine (Label)',
    'KAOMOZI - 駒澤零 - 光の綿（feat.可不）',
    'KAOMOZI - 駒澤零 - 透明な膜と薄い液体（feat.初音ミク）',
    'KAIRUI - 旱',
    'momone - why did i enter the art course (fuluca flip)',
    'HikkieP - Hrt Dance2 Outtake',
    'DJ Skullvomit - E^V^E^R^Y^T^I^M^E^',
    'LeaF - UR+ MusicEater LV99',
    'LeaF - Verlesq',
    'galen tipton - electric wasp nest',
    'HKCR - Alfacenttauri invites aguaderosas - 09/05/2025',
    'Low Income $quad - FAVORITE LABEL MIX 002 : Genome 6.66Mbp w/Yikii',
    'cherish me - failed harvest',
    'PAL.Sounds - E.O.U - Poppin\' Solo',
    'Laxenanchaos - You I Miss Is Gone, But Maybe It Was Only In My Head All Along...',
    'CaӤdy🍬Syлc - Don! Don! Kan! Tsuka! Tsuka! Dodo! Kan! Tsuka! Boy!',
    'Explorers of the Internet - Pachelbel Canon In Deez Major',
    'd.silvestre, MC Zudo Boladão, MC DDSV & MC Lele 011 - Beat Matemático',
    'd.silvestre & MC Lele 011 featuring Yuri Redicopa - Bolhas Makiavélicas',
    'slippymudman - YURI NEVER DIE',
    'galen tipton - dj galen x N. Hell - SUMMER SLUDGE',
    'Widows.de - st.grimes - SOLO CON TE (NTFL Cumbiaedit) [PREMIERE]',
    'Shelter - st.grimes - Endless',
    'XXHARDBIT3S - YOU ALREADY KNO (BLOW NEW JERSEY UP)',
    'angels are real! - have u ever been mellow(boy witch edit)',
    'Miyadda - 2024/10/13 雲散霧消 vol.4 再現mix',
    'YNO - 河矛(KAMU)',
    'HKCR - awaport w/ ｎｏｎｏｋａ - 04/12/2024',
    'katagiri - 【BOF:TT】あかず ft. 可不',
    'LeaF - Breakcore WTF!?',
    'IME - anthï - another mesmerizer pfp',
    'IME - ECOSISTEMAS (Compilation)',
    'YNO - 咫(ATA)',
    'Felina Full Perreo Full Guaracha - Fukcnormal - WORK IT',
    'TURRXCORE RECORDS - ROUND WAVE CRUSHER - YO ME ENAMORE (CUMBIATEMPO DEL RECUERDO)',
    'YNO - KOOKIKI',
    'LeaF - NANO DEATH!!!!!',
    'TEAM MEKANO - Girls in Uboa Shirts (Gloomgaze Tumblr Hyperstitional)',
    'Genome 6.66 Mbp - love life all the time – 2024 social security application process...',
    'Genome 6.66 Mbp - love life all the time – my stationery haul',
    'serenade - 僕には見えない物 (w/ Afdez)',
    'serenade - Amentastic Purupururin',
    'GOOP HOUSE - anthï - hime mesmerization (YABAIYABAI)',
    'GOOP HOUSE - Lumafy, SOULJYNX, pmee, FOCAL FLARE, Blue-Jy, Camely - GOOPTUAL',
    'GOOP HOUSE - GOOP HOUSE VOLUME 9 (Album)',
    'Temma - I\'ve Finally Found You...',
    'DJ Daddy Yonqui - Miku Buceta É Viciante (O Mundo É Meu) [AMEN FUNK THEMED BLOWJOB]',
    'Afdez - ladies, pururin to this',
    'きらいり - CarCrash\'n\'Siren (きらいり Bootleg)',
    'schoolbook_depository - TRVSHBXVT - REAL EMO HOURS (schoolbook_depository remix)',
    'GOOP HOUSE - DJ Daddy Yonqui - DENTA/DURA',
    'DJ Daddy Yonqui - all my fri333nds r mxrderers #AmenPunk (MARROW ver.) 001',
    'serenade - world end with many spice',
    '𝐋𝐘𝐍𝐙𝐙 - nothing like me (Lynzz Remix) - Control Freak',
    'Ryo × xxxlolxxx - 違//egaL 産amplinG 刻/iceR',
    'pleaseloveme - i lost all hope',
    'YNO - oora',
    'ANBOO - YABABAINA (ヤババイナ) - さたぱんP ft. Hatsune Miku',
    'xxxlolxxx - reizoko of a lifetime',
    'きらいり - 18 yo silly breakcore artist from south korea vs. the world',
    'NAO - Another Lifetime',
    'José José - Preso',
    '러블리즈(Lovelyz) - Destiny (나의 지구)',
    '長谷川白紙 HAKUSHI HASEGAWA - Departed',
    'COOL&CREATE/beatMARIO - Night of Nights (Flowering nights remix)',
    'anthï - algún día me separaré de mis amigas [full album + lyrics]',
    '3776 - Policulture',
    'WINTERS OF BLUE - SESIONES SONIDOS DISIDENTES [T1S05]',
    'Frank Ocean - Lens V2 (feat. Travis Scott)',
    'Naoko Gushima (具島直子) - モノクローム',
    'X Japan - Endless Rain',
    'anthï - MENSA MENSA MENSA',
    'NICHIstuffs - Nichijou OST - Kawairashii Nayami Kokoro',
    'きゃりーぱみゅぱみゅ - きゃりーANAN',
    'OSTER project - April Star - Kasane Teto',
    'Toshihiko Sahashi - Simoun OST 2',
    'Sergio Ortega - La Fragua',
    'dismiss yourself - Clannad Original Soundtrack',
    'Camellia - びっくりさせたらおこるよ！',
    'Top wo Nerae! Gunbuster Soundtracks - Symphonic Poem of Gunbuster',
    'Reinoll - Generous Hermit (Arcana)',
    'PASTEL RADIO - Weekend Party Junkie',
    'Franz Schubert - Fantasia for piano, 4 hands in F minor, D. 940',
    'Comrade KASANE TETO sing The Internationale',
    'Sasaki Sayaka - Zzz',
    'Kohei Tanaka - イナズマダブルキック',
    'Frutos del Pais - Sin ti',
    'X Japan - Endless Rain from The Last Live',
    'をををんんん - 恋愛CHU!',
    'Pierre Schaeffer - Suite pour 14 instruments : Vagotte-Gavotte',
    'Joni Mitchell - A Case of You',
    'Russ - I Wanna Go Down With You',
    'Pablo Malaurie - El Monstruo de la Laguna Negra en Venecia',
    'rebe - cuki q me has exo en directo',
    'Hikaru Utada & Skrillex - Face My Fears',
    'Jeanette - Reluz',
    'anthï - botadx',
    'Niñosindigo - Fruta',
    'José José - El Triste en vivo',
    'Anri - Last Summer Whisper',
    '3776チャンネル - もう走れなくなっても',
    'Team Mekano - Mekano World Order',
    'Holly Herndon - Eternal',
    'yahello - The Flow of Fate',
    'Villadiego - NUESTRO TIEMPO TERMINÓ',
    'Niñosindigo - Romance te puedo dar',
    'McFlurryBBL - Yuki Kimura - Love & Joy',
    'Okay Kaya - Dance Like U',
    'Bette Midler - On a Slow Boat to China',
    'Akito Matsuda - 青春の行く先',
    'Toshihiko Sahashi - Hitsuzen to Namida',
    'Akito Matsuda - Seishun no Yukusaki',
    'Kyary Pamyu Pamyu - CANDY CANDY',
    'Slash Andou - Miku miku ni shite ageru',
    'ZAQ - Chuunibyou demo Koi ga Shitai Ren! ZAQ VOICE Full',
    'Kali Uchis - Tomorrow (ft. Tame Impala)',
    'Porter Robinson - Goodbye To A World',
    'MALICE MIZER - 追憶の破片',
    'SAWTOWNE - M@GICAL☆CURE! LOVE ♥ SHOT!',
    'Shining Force World - Shining Force - 1 Hour of Relaxing Music',
    'Dudu Carvalho - Love Never felt So Good',
    '森高千里 - だいて',
    'Percy Grainger - The Power of Rome and the Christian Heart',
    'seiryu72 - 木村由姫 Twinkle Heart',
    'Glen Campbell - Wichita Lineman',
    'Naoko Gushima (具島直子) - キャンディ',
    '鷺巣詩郎 - Toi Et Moi (Orchestral Version)',
    'The Symphony Of Evangelion - Thanatos',
    '3776 - 時空ラブレター～アフター大噴火の世界の君へ～',
    'μ\'s - Sore wa Bokutachi no Kiseki',
    'hold me baby uki uki lady',
    'Ailyn Charm - Movimiento del Corazón (Letra)',
    '10CC - I\'m Not in Love',
    'Kudai - Lejos De La Ciudad',
    'T€∆M M£K4NØ - 𝙲𝚕𝚊𝚜𝚜𝚒𝚌_𝙿𝚛𝚘𝚓𝚎𝚌𝚝_𝟸000​​.​​𝟹𝚐𝚙 [Deluxe Edition]',
    'Potsources - Old MIDI Samples (Microsoft GS Wavetable Synth)',
    'Oval: Textuell',
    'Juan Gabriel - Querida, Contigo Aprendi, Bonita, La Diferencia, Querida, Que Te Pasa, Toda La Vida, Mu...',
    'Kinetica - Disco III Full Album',
    'Fever ray- Here before',
    'Madonna - I Want You feat. Massive Attack (Official Video)',
    'Anri - Remember Summer Days (MACROSS 82-99 Bootleg)',
    'Rev.James Cleveland - peace be still',
    'Kinetica - Eres una Pared',
    'Guppy - 冬の歌',
    'Pérotin - Viderunt Omnes, Sheet Music + Audio',
    'Vikkivvy - Hibike! Euphonium Etude (Notebook Song) Wind Orchestra Version',
    'VASSIŁINA - Sexyless/Someday Μy Prince Will Come (live @Anglican Church of Athens)',
    'Feist - The Limit to your love',
    'The Sakura Wars Chronicle - Sakura Wars TV Opening - (HD) - Lyrics',
    'Malice Mizer - Mayonaka ni Kawashita Yakusoku',
    'Paran Maum - Linda Linda Linda [english subtitles]',
    'Nain Ten - Algo para romper',
    'Nain ten - Lucifer',
    'KODAI100 - リンダリンダ ～明善高校文化部発表会～',
    'anthï - pedro engel anuncia el fin del patriarcado (ep)',
    'Castlevania Legends OST - Track 04 - Bloody Tears',
    'cocolisa666 - NARUTO, HACHIKO (FULL ALBUM)',
    'Guppy - guppy My Sweet',
    'Glenn Gould - So You Want to Write a Fugue? (audio + sheet music)',
    'YaYa Bones - BODIES / YaYa Bones LIVE on Radar Radio x Pxssy Palace',
    'IOSYS - 【クロスフェードデモ】TOHO BOOTLEGS 9【IOSYS】',
    'Do As Infinity / Fukai Mori',
    'LOOΠΔ // 1/3 - Valentine Girl ; [Traducida al Español]',
    'Alabama Shakes - Don\'t Wanna Fight (Live on SNL)',
    'さたぱんP (Sata) feat. 可不 - パキリナ / PAKIRINA',
    'Chatmonchy - Shangri-la (live in ezo)',
    'Ana Tijoux - LUCHIN - VIDEO OFICIAL',
    'MUZUKUN - 桃井はるこ Mail Me [PV]',
    'Oxijinn - とげとげタルめいろスーパードンキーコング2"',
    'ninerecordings - Congo Natty Junglist',
    'Arca - Queer ft. Planningtorock (Audio)',
    'Malice Mizer -Voyage ~Sans Retour~ full album',
    'TWICE - "SIGNAL" M/V',
    'ALI PROJECT - 『禁じられた遊び』『聖少女領域』『私の薔薇を喰みなさい』【ローゼンメイデン】',
    'Doja Cat - "Mooo!" (Official Video)',
    'Cristian Castro - La Nave Del Olvido',
    'ブxルxキ - 01. あめふり天気をGET AWAY!',
    'rebe - un ramito de violetas',
    'death\'s dynamic shroud - 시원한 파도소리 좋아요',
    'Diego Lorenzini - Sexo Amateur',
    'Tsubasa wo Kudasai',
    'ＫＯ𝑇𝑂ちゃんねる - KOTO/ことりっぷ 【スペシャルMV】VHSver',
    'Bryn Terfel & RTÉ Concert Orchestra - \'Die Moritat von Mackie Messer\', live at National Concert Hall',
    'Björk - Sonnets / Unrealities XI',
    '光宗信吉 — Shi No Aphrodite - Tsuioku (Aphrodite of Death: Reminiscence)',
    'Mndsgn - Camelblues',
    '鷺巣 詩郎 - Just For Make Believe',
    'Dimitri from Paris - Neko Mimi Mode',
    'tus amigos nuevos - Tu Fiesta Vale Callampa (En Vivo en Sala Master)',
    'Emmanuel - Tengo Mucho Que Aprender de Ti',
    'Arca - Ether (Audio)',
    'Emmanuel - Este Terco Corazón ((Cover Audio)(Video))',
    'BGOATRag - Caipirinha (IOSYS Remix)',
    '3776 - 歳時記 (Saijiki)',
    'José José - Almohada',
    'Pastor T. L. Barrett - Father I Stretch My Hands',
    '이달의 소녀 (LOONA) - "Flip That"',
    'Raphael - Evergreen PV',
    'Françoise Hardy - Comment te dire adieu (letra en español y francés)',
    'Guppy - SUENALO (OFFICIAL MUSIC VIDEO)',
    '農民F - きみはホエホエむすめ（セリフ無しver）アイドル八犬伝☆ホエホエとらっくす',
    'anthï - Ending',
    'Nain Ten - Demasiado tiempo libre',
    'cocolisa666 - estuve metido en la droga',
    'KINETICA - YO ME VOY DE AQUÍ',
    'LoreHappy - 【GonGoss feat. Hatsune Miku】White Letter【Sub. Español + Romaji】',
    'Lucho Gatica - Ansiedad',
    'Dragon Ball - Romance Te Puedo Dar (COVER LATINO) //',
    'BRINY AIR -Poteneko Academy- Original Sound Track',
    '3776 - 【PV】リピーター - Repeater (Repeat Visitors) - (from Saijiki by 3776)',
    '立秋 - パレード＠アクネートナ（エヌドライバー・ダブステップ・リミックス）',
    'Taeko Ohnuki - 4:00 AM - 1978',
    'Last Night - 01 雪が弾けたその場所で / Yuki ga Hajiketa Sono Basho de【Hatsune Miku 初音ミク】',
    'Momoko Kikuchi - Glass no Sogen',
    'Illusion~Akui no Sanagi- Shojo Kakumei Utena',
    'anthï - la deisi moviendo la cola y soñando algo feliz',
    'Son Lux - "Easy" (Official Video)',
    'vgtrax - EarthBound - Buzz Buzz\'s Prophecy [HQ]',
    'Kasane Teto - Teto territory',
    'MIKUMIKUDANCE - LOVE & JOY',
    'AkiNoTsuki - Yokohama Kaidashi Kikou Best Sounds 05 Distant town',
    'Choclo - Incierta',
    'ガルナ(オワタP) - [official]どうせお前らこんな曲が好きなんだろ？ feat.オワタP（弱音ハク、亞北ネル）',
    'Gilbert O\'Sullivan - CLAIR (Lyrics on screen)',
    'USER92.exe - El campo cambió',
    'Peaceful Days (JP Mix) - Chrono Trigger',
    'Nino Garcia - Sin Razon',
    'ななひら - Jump Over!生物種',
    'Kirinj - 愛のCoda',
    'mad_pumpkin_ - 【 初音ミク】Hoshi no Kakera | 星のカケラ',
    'Malice Mizer - Kioku to Sora (Tetsu era)',
    'Kanon Wakeshima - Still Doll by Kanon Wakeshima [ORIGINAL MUSIC VIDEO]',
    'Rev ft. MAKI & R.Cena - Am I waiting on a Square Space? [Swarce Museum]',
    'Kali Uchis - After The Storm ft. Tyler, The Creator, Bootsy Collins',
    'Alexander Schubert — Sugar, Maths, and Whips [w/ score]',
    'MOSAIC.WAV - Magical Hacker☆くるくるリスク',
    'Reijin Raiga - Jokyoku (Sega Saturn Game OP) | Piano arrangement',
    'Juegos Artificiales - Algoritmos',
    'Halley Labs Associates - 2YR, 40​:​28​.​649',
    'Momoko Kikuchi - Ivory Coast',
    'Fernan_ - 15. 信念の継承',
    'OLIVIA NEWTON JOHN - HOPELESSLY DEVOTED TO YOU (GREASE)',
    '立秋 feat.ちょこ - 竹(真実Ver)',
    'KASANE05 - Teto Territory - Kasane Teto (4K upscale) [SUBTITLES]',
    '3776 - 【PV】水無月六拍子嬰イ調 - Minazuki(June) 6 beats in A-sharp - (from Saijiki by 3776)',
    'IVE 아이브 - \'LOVE DIVE\' MV',
    'サツキ - メズマライザー / 初音ミク・重音テトSV',
    'Queen - I\'m Going Slightly Mad (Official Video)',
    'Jackie Gleason - Days of Wine and Roses',
    'Hi Fi Set - Sky Restaurant',
    'Kali Uchis - Only Girl ft. Steve Lacy, Vince Staples',
    'カルロス袴田(サイゼP) ft. 可不(KAFU) - ちょうだい!!! / PLEASE!!!',
    'さたぱんP (Sata) feat. 初音ミク - ばごーーーん!!!!! / BAGOOOON!!!!!',
    'evananic - A splendored love in reminiscences, once more [ Ano subarashii ai o moichido ]',
    'Ryuichi Sakamoto - Happyend [ Piano Solo ]',
    'F Sen - Miss Kobayashi\'s Dragon Maid S - Ending (Episode 3): Daisuki kobayashi-san',
    'Juana Molina - Wed 21',
    'Trío Los Panchos - Valses Peruanos (Disco completo 1968)',
    'Moi Dix Mois - Monophobia',
    'Vikter Duplaix - Manhood',
    'VacnaPaul - Medieval Music - \'Hardcore\' Party Mix',
    'Michael Jackson, Justin Timberlake - Love Never Felt So Good (Official Video)',
    'Jazzduets - Stevie Wonder Upper structure Triads tutorial',
    'Julia Wolfe - Arsenal of Democracy',
    'Aki Misato - Disarm Dreamer (Genshiken 2 Full Opening)',
    'Panda Bear - Dolphin',
    'Oklou - obvious',
    'Junko Ohashi (大橋纯子) - Telephone Number',
    'Shiro SAGISU - "My Beautiful Blue Earth" by Shiro SAGISU ― SHIRO\'S SONGBOOK 11／Nadia 30 Anniversary【TH & EN Lyrics】',
    'Jett Pistol - Neon Genesis Evangelion Relaxing Soundtrack Collection (2/2)',
    'µ\'s - Kitto Seishun ga Kikoeru (sub ESP / ENG + romaji + Color Coded)',
    'Gilius van Bergeijk - Symfonie der Duizend (Alfabetisch)',
    'Yellow Magic Orchestra - Tong Poo (1978)',
    'Juan Gabriel - Tú Me Dijiste Adiós (Cover Audio)',
    'Joni Mitchell - California',
    '3776 - 洞窟探検',
    'さたぱんP (Sata) feat. 初音ミク・重音テト・ずんだもん - ヤババイナ / YABABAINA',
    'SHIRAKUMO Nagi - Rookie Harbor ~ CrossCode (Original Game Soundtrack)',
    'kyaami - 【重音テト】ODDS & ENDS【UTAUカバー】',
    'Gilius van Bergeijk - D.E.S.',
    '3776チャンネル - Nubes con forma de ojos',
    'Kyary Pamyu Pamyu - Candy Candy - Chan Chaka Chan Chan 2014@Tokyo',
    'Oklou - thank you for recording',
    'Rosana - Si Tu No Estás Aqui',
    'Frank Ocean feat. Brad Pitt - Close To You Live - FYF Fest 2017',
    'NICHIstuffs - Nichijou OST - Koigokoro wa Dangan mo Yawarakakusuru',
    'Rachmaninov - Symphony No. 2 Op. 27 III. Adagio: Adagio (LSO)',
    'mad_mutilator - Boku Wa Tenshi Ja Naiyo (1977) - HARD SUBBED',
    'pom - Just For Fun ft. Hatsune Miku',
    'LIA NADJA - VvV (2020)',
    'Holistic Songwriting - Do THIS with every song you write | Hit Song Architect S1E3',
    'Karte von Schnee - Original Soundtrack',
    'Chicarica - la noche de ayer (video oficial)',
    'Dirty Loops - Baby (Justin Bieber cover)',
    '2ndgenbias - anti-drops in kpop',
    '立秋 - エントランスパレード（悠然リミックス）',
    'Serani Poji - Pipo Pipo',
    'Jai Paul - BTSTU (Edit)',
    'anthï - Zamorano',
    'Arturo Reyes - The End Of Evangelion - Komm Süsser Tod',
    'TOWA TEI WITH IKUKO HARADA (CLAMMBON) - "MARS"',
    'DECO*27 - パラサイト feat. 初音ミク',
    'Kazuka Yumi - Kasane Teto - Song of Robot\'s Ear |Tack 16| - Final track',
    'Juan Gabriel - La Diferencia',
    'Sin Orbita - Principio y Final (Full Album)',
    '立秋 feat.ちょこ - 【BOFXVII】田中',
    'anthï - funa a utena la chica revolucionaria',
    'chestnut li - Linda Linda 終わらない歌 Owaranai Uta',
    'Jun Togawa – Suki Suki Daisuki (Official Music Video)',
    'Martijn Padding - Kier',
    'María Compás - Falsa Entrega',
    'Alexander Quinteros B. - 2020 (Album completo)',
    '(Mitchie M ft. Hatsune Miku) cosmic ballad (Sub español + romaji)',
    'Kali Uchis - Honey Baby (Single)',
    'Ibeyi - Mama Says (Official Video)',
    'Jazzduets - Bill Evans/ Erik Satie Stupendous endings',
    '立秋 - パレード　アクネートナ',
    'Violeta Castillo - Errorws de tipeo (Full album)',
    'Carpenters - I Need To Be In Love',
    'T-Square w/ Tamana Girls Band - Omens of Love (Kumamoto, 1996)',
    'satamikoR - サントリー ビール CM 松田聖子 - Sweet Memories カサブランカ&ボクシング編',
    '첫사랑(CSR) - \'첫사랑 (Pop? Pop!)\' OFFICIAL MV',
    'Dejen Algo - Mi AFP me asaltó',
    '立秋 ft. ちょこ - まるくてはやくてすさまじいリズムもっとすさまじいVer',
    '鷺巣詩郎 - Magic Touch (Orchestral Version)',
    'NewJeans (뉴진스) - \'ASAP\' Official MV',
    '1angelette - Hatsune Miku x Kagamine Rin: Doki Doki Yuri Gakuen (English + Romaji lyrics)',
    'Harito - Hello Hello Everyday (OMOIDE LABEL - Hello Hello Everyday)',
    'Juan Gabriel - La Diferencia ( bellas artes 1990)',
    'VIN - Gunbuster: Symphonic Poem',
    'Nichijou OST - Poem of Yukko',
    'まらしぃ × 堀江晶太(kemu) feat.初音ミク（Hatsune Miku） - 十年越しのラストピース',
    'μ\'s - Bokura wa Ima no Naka de (Love Live! School idol project OP Full)',
    'Kikuo - そして君は月になった',
    'AKB48 - 【MV full】 Everyday、カチューシャ / AKB48[公式]',
    'KOTO/プラトニックプラネット',
    'joji - thom',
    'Nichijou OST - Dada wo Koneru Tensai',
    'BRUCE SMEAR – PICK & ROLL',
    'SHIRAKUMO Nagi - Battle 2 ~ CrossCode (Original Game Soundtrack)',
    'björk - triumph of a heart',
    '竹内まりや Mariya Takeuchi - Morning Glory (Tatsuro Yamashita) {1982}',
    'Tommy Pickles - Pop Contra el Suicidio EP',
    'Charles Ives - General Booth Enters into Heaven (1914)',
    'Toshihiko Sahashi - Yasuragi no Tsubsa (Simoun OST)',
    'Yokohama Kaidashi Kikou Best Sounds 09 It Was Breezing',
    'Akito Matsuda - Kyoraisuru Omoi / 去来する想い (Piano arrangement)',
    'James Blake - If The Car Beside You Moves Ahead (Official Video)',
    'Ryuichi Sakamoto - Amore [ Piano Solo ]',
    'HARU NEMURI 春ねむり - 「bang」（Official Music Video）',
    'Hidrogenesse - No hay nada más triste que lo tuyo (B.S.O. Distancias Cortas, 2016)',
    'La primera marcha contra Pinochet fue en el funeral de Neruda, cantando La Internacional 1973.'
];

let musicIndex = Math.floor(Math.random() * musicList.length);
console.log(musicList[musicIndex]);
$("#music").html(musicList[musicIndex]);

// date
function getRandomDate() {
    const months = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
    const specialYears = [
        "1941", "0", "-40", "2026", "1300", "9999", "2036", "2700", 
        "that year noriko arrived to earth in the final episode of toppu o nerae"
    ];

    const useSpecialYear = Math.random() < 0.05;
    let year, month, day;

    if (useSpecialYear) {
        year = specialYears[Math.floor(Math.random() * specialYears.length)];
        if (!isNaN(Number(year))) {
            year = Number(year);
            month = Math.floor(Math.random() * 2);
            day = Math.floor(Math.random() * 30) + 1;
            return `[${day} / ${months[month]} / ${year}]`;
        } else {
            return `[${year}]`;
        }
    } else {
        year = Math.floor(Math.random() * (2025 - 2009 + 1)) + 2009;
        month = Math.floor(Math.random() * 2);
        day = Math.floor(Math.random() * 30) + 1;
        return `[${day} / ${months[month]} / ${year}]`;
    }
}

const randomDate = getRandomDate();
console.log(randomDate);
$("#date").html(randomDate);

// RELOAD BUTTON 
function setupReloadButton() {
    const btn = document.querySelector("#reload");
    console.log(btn);
    
    if (btn) {
        btn.addEventListener("click", function() {
            window.scrollTo(0, 0);
            setTimeout(() => {
                location.reload();
            }, 100);
        });
    }
}

// SCROLLING TEXT 
function setupScrollingText() {
    const scrollingText = document.querySelector('.scrolling_text');
    
    const randomTop = Math.floor(Math.random() * 801);
    scrollingText.style.top = randomTop + 'px';
    
    if (Math.random() <= 0.2) {
        scrollingText.style.opacity = '1';
    }
}

function initVisitCounter() {
    if (typeof(Storage) === "undefined") {
        return;
    }

    let visitCount = localStorage.getItem('visitCount');
    
    if (visitCount === null) {
        visitCount = 1;
    } else {
        visitCount = parseInt(visitCount) + 1;
    }
    
    localStorage.setItem('visitCount', visitCount);
    
    console.log(`Visitas: ${visitCount}`);
    
    const counterElement = document.getElementById('visit-counter');
    if (counterElement) {
        counterElement.textContent = `times chosen: ${visitCount}`;
    }
}

function setupConnectButton() {
    const button = document.getElementById('toggle-button');
    let isConnected = false;
    
    button.textContent = "connect";
    
    button.addEventListener('click', function() {
        if (!isConnected) {
            button.textContent = "we're connected now!!";
            isConnected = true;
        }
    });
}

// SONIDOS RANDOM
const soundArray = [
    "sound/1.mp3",
    "sound/2.mp3", 
    "sound/3.mp3",
    "sound/4.mp3",
    "sound/5.mp3",
    "sound/6.mp3",
    "sound/7.mp3",
    "sound/8.mp3",
    "sound/9.mp3",
    "sound/10.mp3"
];

function playRandomSound() {
    const randomIndex = Math.floor(Math.random() * soundArray.length);
    const audioElement = document.getElementById('random-audio');
    
    // volumen
    audioElement.volume = 0.4; 

    audioElement.src = soundArray[randomIndex];
    audioElement.play().catch(error => {
        console.log("Error reproduciendo audio:", error);
    });
}

function setupSoundButton() {
    const soundBtn = document.getElementById('random-sound-btn');
    
    if (soundBtn) {
        soundBtn.addEventListener('click', playRandomSound);
    }
}

// VOLUMEN SLIDER
function setupVolumeControl() {
    const volumeSlider = document.getElementById('volume-slider');
    
    if (!volumeSlider) return;
    
    const savedVolume = localStorage.getItem('musicVolume');
    if (savedVolume !== null) {
        volumeSlider.value = savedVolume;
    }
    
    volumeSlider.addEventListener('input', (e) => {
        const volume = e.target.value;
        localStorage.setItem('musicVolume', volume);
        
        window.dispatchEvent(new CustomEvent('volumeChange', { detail: volume }));
    });
}


// EVENT LISTENER PRINCIPAL
document.addEventListener('DOMContentLoaded', function() {
    setupVolumeControl();
    setupReloadButton();
    setupScrollingText();
    initVisitCounter();
    setupConnectButton();
    setupSoundButton(); // ← Agrega esta línea
    assignRandomImages(); 
    randomizeVideos();
    
    // Configurar el botón de redirección
    const enterButton = document.querySelector('#enter-button');
    if (enterButton) {
        enterButton.addEventListener('click', redirectToPages);
    }
});