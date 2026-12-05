// Library of key dates. Rule syntax:
// F:MM-DD fixed | N:mon:nth:wd nth weekday (nth -1 = last) | M:nth:wd monthly | E:n Easter+n | OE:n Orthodox Easter+n
// ADV:n First Sunday of Advent+n | EPI US Epiphany | BAP Baptism of the Lord | HF Holy Family | ELEC Election Day
// F13 Friday the 13th | FM full moons | SOL:0-3 Mar equinox, Jun solstice, Sep equinox, Dec solstice
// Item: [id, name, rule, span(days, default 1), offset(days, default 0), note]
const LIB_GROUPS=[
{g:'lds',name:'Latter-day Saint (LDS)',items:[
['lds-gc-apr','General Conference – April (Sat–Sun)','N:4:1:0',2,-1,'Weekend ending on the first Sunday of April.'],
['lds-gc-oct','General Conference – October (Sat–Sun)','N:10:1:0',2,-1,'Weekend ending on the first Sunday of October.'],
['lds-fast','Fast Sunday (monthly)','M:1:0',1,0,'Usually the first Sunday of the month; may shift around general or stake conference.'],
['lds-org','Organization of the Church (April 6)','F:04-06'],
['lds-aaronic','Restoration of the Aaronic Priesthood','F:05-15'],
['lds-rs','Relief Society founding','F:03-17'],
['lds-primary','Primary founding','F:08-25'],
['lds-kirtland','Kirtland Temple dedication','F:03-27'],
['lds-moroni','Angel Moroni / gold plates (Sept 21–22)','F:09-21',2],
['lds-js-death','Martyrdom of Joseph and Hyrum Smith','F:06-27'],
['lds-by-bday','Brigham Young\'s birthday','F:06-01'],
['lds-pioneer','Pioneer Day','F:07-24'],
['lds-js-bday','Joseph Smith\'s birthday','F:12-23'],
['lds-xmas-dev','First Presidency Christmas Devotional (approx.)','N:12:1:0',1,0,'Usually early December; confirm each year.'],
['lds-easter','Easter Sunday','E:0'],
['lds-palm','Palm Sunday','E:-7']
]},
{g:'christian',name:'Christian (shared, Protestant, Orthodox)',items:[
['c-advent','Advent season (to Christmas Eve)','ADV:0','ADVSEASON'],
['c-adv1','First Sunday of Advent','ADV:0'],['c-adv2','Second Sunday of Advent','ADV:7'],['c-adv3','Third Sunday of Advent','ADV:14'],['c-adv4','Fourth Sunday of Advent','ADV:21'],
['c-xmaseve','Christmas Eve','F:12-24'],['c-xmas','Christmas Day','F:12-25'],
['c-12days','Twelve Days of Christmas','F:12-25',12],
['c-watch','Watch Night (New Year\'s Eve)','F:12-31'],
['c-epiph','Epiphany (January 6)','F:01-06'],
['c-candle','Candlemas / Presentation of the Lord','F:02-02'],
['c-transfig','Transfiguration Sunday (before Lent)','E:-49'],
['c-shrove','Shrove Tuesday / Mardi Gras','E:-47'],
['c-ash','Ash Wednesday','E:-46'],
['c-lent','Lent (Ash Wednesday–Holy Saturday)','E:-46',46],
['c-palm','Palm Sunday','E:-7'],
['c-holyweek','Holy Week (Palm Sunday–Easter)','E:-7',8],
['c-maundy','Maundy Thursday','E:-3'],['c-goodfri','Good Friday','E:-2'],['c-holysat','Holy Saturday','E:-1'],
['c-easter','Easter Sunday','E:0'],
['c-ascension','Ascension Day (Thursday)','E:39'],['c-pentecost','Pentecost','E:49'],['c-trinity','Trinity Sunday','E:56'],
['c-reform','Reformation Day','F:10-31'],['c-allsaints','All Saints\' Day','F:11-01'],['c-allsouls','All Souls\' Day','F:11-02'],
['c-ctk','Christ the King Sunday','ADV:-7'],
['o-xmas','Orthodox Christmas (Jan 7)','F:01-07'],
['o-goodfri','Orthodox Good Friday','OE:-2'],['o-easter','Orthodox Easter (Pascha)','OE:0'],['o-pent','Orthodox Pentecost','OE:49']
]},
{g:'catholic-move',name:'Catholic – movable feasts (US usage)',items:[
['cm-epi','Epiphany (US, Sunday Jan 2–8)','EPI'],
['cm-bap','Baptism of the Lord','BAP'],
['cm-laetare','Laetare Sunday','E:-21'],
['cm-divmercy','Divine Mercy Sunday','E:7'],
['cm-asc','Ascension (most US provinces, Sunday)','E:42',1,0,'Some provinces keep Thursday (Easter +39).'],
['cm-mother','Mary, Mother of the Church','E:50'],
['cm-trinity','Most Holy Trinity','E:56'],
['cm-corpus','Corpus Christi (US, Sunday)','E:63'],
['cm-sacred','Most Sacred Heart of Jesus','E:68'],
['cm-immheart','Immaculate Heart of Mary','E:69'],
['cm-ctk','Christ the King','ADV:-7'],
['cm-gaudete','Gaudete Sunday','ADV:14'],
['cm-hf','Holy Family','HF'],
['cm-triduum','Easter Triduum (Holy Thursday–Easter)','E:-3',4]
]},
{g:'catholic',name:'Catholic – saints and feasts (General Roman Calendar)',items:[]},
{g:'catholic-us',name:'Catholic – US proper calendar',items:[
['us-seton','St. Elizabeth Ann Seton','F:01-04'],['us-neumann','St. John Neumann','F:01-05'],['us-bessette','St. André Bessette','F:01-06'],
['us-unborn','Day of Prayer for the Unborn','F:01-22'],['us-drexel','St. Katharine Drexel','F:03-03'],['us-damien','St. Damien de Veuster','F:05-10'],
['us-isidore','St. Isidore the Farmer','F:05-15'],['us-serra','St. Junípero Serra','F:07-01'],['us-kateri','St. Kateri Tekakwitha','F:07-14'],
['us-cabrini','St. Frances Xavier Cabrini','F:11-13'],['us-duchesne','St. Rose Philippine Duchesne','F:11-18'],['us-guad','Our Lady of Guadalupe (US feast)','F:12-12']
]},
{g:'us',name:'American holidays',items:[
['us-ny','New Year\'s Day','F:01-01'],['us-mlk','Martin Luther King Jr. Day','N:1:3:1'],['us-groundhog','Groundhog Day','F:02-02'],
['us-valentine','Valentine\'s Day','F:02-14'],['us-pres','Presidents\' Day','N:2:3:1'],['us-dst-start','Daylight saving time begins','N:3:2:0'],
['us-stpat','St. Patrick\'s Day','F:03-17'],['us-april','April Fools\' Day','F:04-01'],['us-mothers','Mother\'s Day','N:5:2:0'],
['us-memorial','Memorial Day','N:5:-1:1'],['us-flag','Flag Day','F:06-14'],['us-fathers','Father\'s Day','N:6:3:0'],['us-june','Juneteenth','F:06-19'],
['us-july4','Independence Day','F:07-04'],['us-labor','Labor Day','N:9:1:1'],['us-grand','Grandparents Day','N:9:1:1',1,6],
['us-911','Patriot Day (Sept 11)','F:09-11'],['us-columbus','Columbus / Indigenous Peoples\' Day','N:10:2:1'],['us-halloween','Halloween','F:10-31'],
['us-dst-end','Daylight saving time ends','N:11:1:0'],['us-election','Election Day','ELEC'],['us-veterans','Veterans Day','F:11-11'],
['us-thanks','Thanksgiving','N:11:4:4'],['us-thanksweekend','Thanksgiving weekend (Thu–Sun)','N:11:4:4',4],['us-blackfri','Black Friday','N:11:4:4',1,1],
['us-pearl','Pearl Harbor Remembrance Day','F:12-07'],['us-xmas','Christmas Day','F:12-25'],['us-nye','New Year\'s Eve','F:12-31']
]},
{g:'season',name:'Seasonal and other recurring dates',items:[
['s-mareq','Spring (March) equinox','SOL:0'],['s-junsol','Summer (June) solstice','SOL:1'],['s-sepeq','Fall (September) equinox','SOL:2'],['s-decsol','Winter (December) solstice','SOL:3'],
['s-imbolc','February 2 (cross-quarter)','F:02-02'],['s-may','April 30–May 1 (cross-quarter)','F:04-30',2],['s-aug','August 1 (cross-quarter)','F:08-01'],['s-oct','October 31–November 1 (cross-quarter)','F:10-31',2],
['s-f13','Friday the 13th','F13'],['s-fm','Full moons','FM',1,0,'Calculated for this device\'s time zone.']
]},
{g:'ritual',name:'Ritual Dates',desc:'From Alison Miller, Healing the Unimaginable: Treating Ritual Abuse and Mind Control (Karnac, 2012), Appendix 2, pp. 291–293 (calendar by Stella Katz). Dates and spellings vary between groups. The appendix notes that celebrations are often held on the full moon nearest the listed date and occur from midnight to dawn on the day listed; consider also tracking full moons.',items:[
['r-newyear','New Year','F:01-01'],
['r-winebald','St. Winebald Day','F:01-07',1,0,'Correlates with Christian Epiphany.'],
['r-revels-jan','Satanic Revels (January)','F:01-17'],
['r-agre','St. Agre\'s Day','F:01-20'],
['r-imbolc','Imbolc / Candlemas','F:02-01',2,0,'Feb 1 or 2, or the first full moon of Aquarius.'],
['r-shrovetide','Shrovetide (three days before Ash Wednesday)','E:-49',3],
['r-walpurgis-feb','St. Walpurgis Day','F:02-25'],
['r-eichatadt','St. Eichatadt Day','F:03-01'],
['r-spring-eq','Spring Equinox (March 20–21)','F:03-20',2],
['r-easter','Easter (baptisms, rebirth, high black mass, mock crucifixions)','E:0',1,0,'The appendix lists four Easter observances.'],
['r-prep-sac','Preparation period (April 19–May 1)','F:04-19',13],
['r-grand-climax','Grand Climax / Da Meur Corpus de Baahl (April 21–May 1)','F:04-21',11],
['r-walpurgis','Walpurgis Night (Corpus de Baahl)','F:04-30'],
['r-beltane','Beltane','F:05-01'],
['r-summer-sol','Summer Solstice','F:06-21'],
['r-midsummer','Midsummer\'s Eve','F:06-23'],
['r-demon-jul','Demon Revels (July)','F:07-01'],
['r-jul17','Sacrifices of first-born males (July 17–23)','F:07-17',7],
['r-lugh','Lughnassadh','F:08-02'],
['r-revels-aug','Satanic Revels (August)','F:08-03'],
['r-beast-prep','Preparation begins for the Feast of the Beast / Marriage to Satan','F:08-26'],
['r-beast','Feast of the Beast','F:09-07'],
['r-midnight-host','Midnight Host (Fall Equinox, Sept 20–21)','F:09-20',2],
['r-halloween-season','Halloween season (October 29–November 1)','F:10-29',4,0,'Series of related rituals per the appendix footnote.'],
['r-allhallows','All Hallows Eve','F:10-29'],
['r-samain','Samain','F:10-31'],
['r-halloween','Halloween (November 1)','F:11-01'],
['r-revels-nov','Satanic Revels (November)','F:11-04'],
['r-winter-sol','Winter Solstice (December 12–22)','F:12-12',11],
['r-demon-xmas','Demon Revels (Christmas, Dec 24–25)','F:12-24',2]
]}
];
// General Roman Calendar fixed celebrations [MM-DD, name, rank]
const GRC=`01-01|Mary, Holy Mother of God|S
01-02|Sts. Basil the Great and Gregory Nazianzen|M
01-03|Most Holy Name of Jesus|O
01-06|Epiphany of the Lord|S
01-07|St. Raymond of Penyafort|O
01-13|St. Hilary|O
01-17|St. Anthony, Abbot|M
01-20|St. Fabian|O
01-20|St. Sebastian|O
01-21|St. Agnes|M
01-22|St. Vincent, Deacon|O
01-24|St. Francis de Sales|M
01-25|Conversion of St. Paul|F
01-26|Sts. Timothy and Titus|M
01-27|St. Angela Merici|O
01-28|St. Thomas Aquinas|M
01-31|St. John Bosco|M
02-02|Presentation of the Lord|F
02-03|St. Blaise|O
02-03|St. Ansgar|O
02-05|St. Agatha|M
02-06|St. Paul Miki and Companions|M
02-08|St. Jerome Emiliani|O
02-08|St. Josephine Bakhita|O
02-10|St. Scholastica|M
02-11|Our Lady of Lourdes|O
02-14|Sts. Cyril and Methodius|M
02-17|Seven Holy Founders of the Servite Order|O
02-21|St. Peter Damian|O
02-22|Chair of St. Peter|F
02-23|St. Polycarp|M
02-27|St. Gregory of Narek|O
03-04|St. Casimir|O
03-07|Sts. Perpetua and Felicity|M
03-08|St. John of God|O
03-09|St. Frances of Rome|O
03-17|St. Patrick|O
03-18|St. Cyril of Jerusalem|O
03-19|St. Joseph, Spouse of Mary|S
03-23|St. Turibius of Mogrovejo|O
03-25|Annunciation of the Lord|S
04-02|St. Francis of Paola|O
04-04|St. Isidore|O
04-05|St. Vincent Ferrer|O
04-07|St. John Baptist de la Salle|M
04-11|St. Stanislaus|M
04-13|St. Martin I|O
04-21|St. Anselm|O
04-23|St. George|O
04-23|St. Adalbert|O
04-24|St. Fidelis of Sigmaringen|O
04-25|St. Mark, Evangelist|F
04-28|St. Peter Chanel|O
04-28|St. Louis Grignion de Montfort|O
04-29|St. Catherine of Siena|M
04-30|St. Pius V|O
05-01|St. Joseph the Worker|O
05-02|St. Athanasius|M
05-03|Sts. Philip and James|F
05-10|St. John of Ávila|O
05-12|Sts. Nereus and Achilleus|O
05-12|St. Pancras|O
05-13|Our Lady of Fatima|O
05-14|St. Matthias|F
05-18|St. John I|O
05-20|St. Bernardine of Siena|O
05-21|St. Christopher Magallanes and Companions|O
05-22|St. Rita of Cascia|O
05-25|St. Bede the Venerable|O
05-25|St. Gregory VII|O
05-25|St. Mary Magdalene de' Pazzi|O
05-26|St. Philip Neri|M
05-27|St. Augustine of Canterbury|O
05-29|St. Paul VI|O
05-31|Visitation of the Blessed Virgin Mary|F
06-01|St. Justin|M
06-02|Sts. Marcellinus and Peter|O
06-03|St. Charles Lwanga and Companions|M
06-05|St. Boniface|M
06-06|St. Norbert|O
06-09|St. Ephrem|O
06-11|St. Barnabas|M
06-13|St. Anthony of Padua|M
06-19|St. Romuald|O
06-21|St. Aloysius Gonzaga|M
06-22|St. Paulinus of Nola|O
06-22|Sts. John Fisher and Thomas More|O
06-24|Nativity of St. John the Baptist|S
06-27|St. Cyril of Alexandria|O
06-28|St. Irenaeus|M
06-29|Sts. Peter and Paul|S
06-30|First Martyrs of the Holy Roman Church|O
07-03|St. Thomas, Apostle|F
07-04|St. Elizabeth of Portugal|O
07-05|St. Anthony Zaccaria|O
07-06|St. Maria Goretti|O
07-09|St. Augustine Zhao Rong and Companions|O
07-11|St. Benedict|M
07-13|St. Henry|O
07-14|St. Camillus de Lellis|O
07-15|St. Bonaventure|M
07-16|Our Lady of Mount Carmel|O
07-20|St. Apollinaris|O
07-21|St. Lawrence of Brindisi|O
07-22|St. Mary Magdalene|F
07-23|St. Bridget|O
07-24|St. Sharbel Makhluf|O
07-25|St. James, Apostle|F
07-26|Sts. Joachim and Anne|M
07-29|Sts. Martha, Mary and Lazarus|M
07-30|St. Peter Chrysologus|O
07-31|St. Ignatius of Loyola|M
08-01|St. Alphonsus Liguori|M
08-02|St. Eusebius of Vercelli|O
08-02|St. Peter Julian Eymard|O
08-04|St. John Vianney|M
08-05|Dedication of the Basilica of St. Mary Major|O
08-06|Transfiguration of the Lord|F
08-07|St. Sixtus II and Companions|O
08-07|St. Cajetan|O
08-08|St. Dominic|M
08-09|St. Teresa Benedicta of the Cross|O
08-10|St. Lawrence, Deacon|F
08-11|St. Clare|M
08-12|St. Jane Frances de Chantal|O
08-13|Sts. Pontian and Hippolytus|O
08-14|St. Maximilian Kolbe|M
08-15|Assumption of the Blessed Virgin Mary|S
08-16|St. Stephen of Hungary|O
08-19|St. John Eudes|O
08-20|St. Bernard|M
08-21|St. Pius X|M
08-22|Queenship of the Blessed Virgin Mary|M
08-23|St. Rose of Lima|O
08-24|St. Bartholomew|F
08-25|St. Louis|O
08-25|St. Joseph Calasanz|O
08-27|St. Monica|M
08-28|St. Augustine of Hippo|M
08-29|Passion of St. John the Baptist|M
09-03|St. Gregory the Great|M
09-05|St. Teresa of Calcutta|O
09-08|Nativity of the Blessed Virgin Mary|F
09-09|St. Peter Claver|O
09-12|Most Holy Name of Mary|O
09-13|St. John Chrysostom|M
09-14|Exaltation of the Holy Cross|F
09-15|Our Lady of Sorrows|M
09-16|Sts. Cornelius and Cyprian|M
09-17|St. Robert Bellarmine|O
09-17|St. Hildegard of Bingen|O
09-19|St. Januarius|O
09-20|Sts. Andrew Kim Tae-gon, Paul Chong Ha-sang and Companions|M
09-21|St. Matthew|F
09-23|St. Pius of Pietrelcina (Padre Pio)|M
09-26|Sts. Cosmas and Damian|O
09-27|St. Vincent de Paul|M
09-28|St. Wenceslaus|O
09-28|St. Lawrence Ruiz and Companions|O
09-29|Sts. Michael, Gabriel and Raphael, Archangels|F
09-30|St. Jerome|M
10-01|St. Thérèse of the Child Jesus|M
10-02|Holy Guardian Angels|M
10-04|St. Francis of Assisi|M
10-05|St. Faustina Kowalska|O
10-06|St. Bruno|O
10-07|Our Lady of the Rosary|M
10-09|St. Denis and Companions|O
10-09|St. John Leonardi|O
10-09|St. John Henry Newman|O
10-11|St. John XXIII|O
10-14|St. Callistus I|O
10-15|St. Teresa of Jesus (Ávila)|M
10-16|St. Hedwig|O
10-16|St. Margaret Mary Alacoque|O
10-17|St. Ignatius of Antioch|M
10-18|St. Luke, Evangelist|F
10-19|Sts. John de Brébeuf, Isaac Jogues and Companions|O
10-19|St. Paul of the Cross|O
10-22|St. John Paul II|O
10-23|St. John of Capistrano|O
10-24|St. Anthony Mary Claret|O
10-28|Sts. Simon and Jude|F
11-01|All Saints|S
11-02|All Souls (All the Faithful Departed)|S
11-03|St. Martin de Porres|O
11-04|St. Charles Borromeo|M
11-09|Dedication of the Lateran Basilica|F
11-10|St. Leo the Great|M
11-11|St. Martin of Tours|M
11-12|St. Josaphat|M
11-15|St. Albert the Great|O
11-16|St. Margaret of Scotland|O
11-16|St. Gertrude|O
11-17|St. Elizabeth of Hungary|M
11-18|Dedication of the Basilicas of Sts. Peter and Paul|O
11-21|Presentation of the Blessed Virgin Mary|M
11-22|St. Cecilia|M
11-23|St. Clement I|O
11-23|St. Columban|O
11-24|St. Andrew Dung-Lac and Companions|M
11-25|St. Catherine of Alexandria|O
11-30|St. Andrew, Apostle|F
12-03|St. Francis Xavier|M
12-04|St. John Damascene|O
12-06|St. Nicholas|O
12-07|St. Ambrose|M
12-08|Immaculate Conception|S
12-09|St. Juan Diego|O
12-10|Our Lady of Loreto|O
12-11|St. Damasus I|O
12-12|Our Lady of Guadalupe|O
12-13|St. Lucy (Lucia)|M
12-14|St. John of the Cross|M
12-21|St. Peter Canisius|O
12-23|St. John of Kanty|O
12-25|Nativity of the Lord (Christmas)|S
12-26|St. Stephen, First Martyr|F
12-27|St. John, Apostle and Evangelist|F
12-28|Holy Innocents|F
12-29|St. Thomas Becket|O
12-31|St. Sylvester I|O`;
const RANK={S:'Solemnity',F:'Feast',M:'Memorial',O:'Optional memorial'};
// IDs come from date + name so they never change when lines are added. Don't rename existing entries; add new lines instead.
const _slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
LIB_GROUPS.find(g=>g.g==='catholic').items=GRC.trim().split('\n').filter(l=>l.trim()).map(l=>{const[md,n,r]=l.split('|').map(x=>x.trim());return['grc-'+md+'-'+_slug(n),n,'F:'+md,1,0,RANK[r]||''];});
