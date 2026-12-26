export default {
  title: "Ana Bileşenler",
  description:
    "Bileşenler, kullanıcı arayüzleri için temel yapı taşlarıdır. Yeniden kullanılabilir bir bileşen kütüphanesi oluşturmak, ürün geliştirme iş akışınızı iyileştirerek tasarım ve teknik borcu azaltır ve süreci hızlandırır. Temel bileşenler, anlamını kaybetmeden granüler parçalara ayrılamaz.",
  sections: {
    "c-accordion": {
      title: "Akordeon (Accordion)",
      description:
        "Akordeon, tetikleyici elemanın basılmasıyla içerik bölgelerinin görünürlüğünü değiştiren bir yapıdır.",
      checklist: {
        "c-accordion-active": {
          title: "Etkin durum",
          description:
            "Akordeon, içerik görünürlüğünü değiştirmek için iki farklı durumda gelmelidir. Eğer bir akordeon tetikleyici bir simge görüntülerse, durumlar arasında görsel olarak fark olmalıdır.",
        },
        "c-accordion-composition": {
          title: "Bileşim",
          description:
            "İçerik alanı, diğer bileşenleri de içerecek şekilde çeşitli içerik türlerini destekleyecek kadar esnek olmalıdır.",
        },
        "c-accordion-transition": {
          title: "Geçiş animasyonu",
          description:
            "Kullanıcıların durumlar arasında geçiş yaparken bileşen davranışını anlamalarına yardımcı olacak hafif bir animasyon eklenmelidir.",
        },
        "c-accordion-a11y-relation": {
          title: "İçerik ve tetikleyici ilişkisi",
          description:
            "Yardımcı teknolojilerle içerik alanına odaklandığında, tetikleyici elemandan ilave bağlam bildirilmelidir.",
        },
      },
    },
    "c-alert": {
      title: "Uyarı (Alert)",
      description:
        "Uyarı, sayfanın tamamı veya belirli bir alanı hakkında önemli bir mesajı gösterir.",
      checklist: {
        "c-alert-colors": {
          title: "Renkler",
          description:
            "Uyarının görsel görünümünü rolüne göre ayırt etmek önemlidir. Rol ayrımı için arka plan renkleri kullanılıyorsa, uyarı içindeki içerikle yeterli kontrast oranının sağlandığından emin olunmalıdır.",
        },
        "c-alert-title": {
          title: "Başlık desteği",
          description:
            "Başlık kullanmak, uzun uyarı mesajlarında kullanıcının mesajın bağlamını daha hızlı anlamasına yardımcı olabilir.",
        },
        "c-alert-icon": {
          title: "Simge desteği",
          description:
            "Simge, uyarının rolünü gösterir ve renk körü insanlar için ek bir ipucu sağlar.",
        },
        "c-alert-actions": {
          title: "Ek işlemler",
          description:
            "Uyarı içindeki işlemler, metinleriyle ilgili olmalı ve kullanıcıya gönderilen mesaja tepki verme imkanı sağlamalıdır.",
        },
        "c-alert-responsive": {
          title: "Duyarlılık",
          description:
            "Uyarı, görüntüleme alanına göre uyum sağlayabilmeli ve mobil cihazlarda genellikle tam genişlikli hale gelerek alan tasarrufu sağlamalıdır.",
        },
        "c-alert-a11y-roles": {
          title: "Erişilebilirlik rolleri",
          description:
            "Yardımcı teknolojiler kullanıldığında uyarılar, erişilebilirlik rollerini doğru bir şekilde bildirmelidir.",
        },
      },
    },
    "c-avatar": {
      title: "Avatar",
      description:
        "Kullanıcı fotoğrafının küçük bir özeti, kuruluş veya diğer içerik türlerinin görsel temsili.",
      checklist: {
        "c-avatar-image": {
          title: "Görüntü (Image)",
          description:
            "Avatarlar, görüntüyü şekillerine uydurmalı ve bu görüntüyü bilinmeyen veri kaynaklarından alabilir, bu nedenle herhangi bir görüntü boyutu ile çalışabilmelidir.",
        },
        "c-avatar-image-fallback": {
          title: "Görüntü yedekleme",
          description:
            "Görüntü geçilmemesi durumunda veya bir görüntü yüklenme hatası olduğunda, avatarlar farklı bir görüntü, simge veya metin başlangıcı ile yedek gösterebilmelidir.",
        },
        "c-avatar-sizes": {
          title: "Boyutlar",
          description:
            "Avataru kullanmak için birçok bağlam vardır ve bileşen için farklı boyutları desteklemek önemlidir. Ortalama projeler için en az 2-3 farklı boyut kullanmalı ve en azından küçük bir boyutun bulunması sağlanmalıdır.",
        },
        "c-avatar-colors": {
          title: "Renkler",
          description:
            "Bir arka plan rengi, görüntü olmadan kullanıldığında avatar şekline uygulanmalıdır. Simge ve metnin arka planla yeterli kontrast oranına sahip olduğundan emin olunmalıdır (WCAG AA standardına göre).",
        },
        "c-avatar-shape": {
          title: "Şekil",
          description:
            "Avatarlar, kullanıldıkları alanlara bağlı olarak kare veya daire gibi birden fazla şekli destekleyebilir.",
        },
        "c-avatar-group": {
          title: "Avatar grupları",
          description:
            "Birden fazla avatar, bir kullanıcı grubunu temsil etmek için bir araya getirilebilir.",
        },
        "c-avatar-a11y-label": {
          title: "Erişilebilirlik etiketi",
          description:
            "Avatar, dekoratif olmayan görüntüler için kullanıldığında ve içeriğinin metin temsili olmadığında bir erişilebilirlik etiketi sağlamalıdır.",
        },
      },
    },
    "c-badge": {
      title: "Rozet (Badge)",
      description:
        "Nesnenin veya kullanıcı girdisinin durumunu temsil eden kompakt bir öğe.",
      checklist: {
        "c-badge-colors": {
          title: "Renkler",
          description:
            "Rozetler, ürününüzde çeşitli rolleri oynayabilir ve her rol için önceden belirlenmiş bir renge sahip olmak, kullanıcıların anlamlarını anlamalarına yardımcı olmalıdır. Renkleri değiştirirken, metnin arka planla yeterli kontrast oranına sahip olduğundan emin olunmalıdır (WCAG AA standardına göre).",
        },
        "c-badge-variants": {
          title: "Çeşitler",
          description:
            "Rozetlerin üründe hangi yerde göründüğüne bağlı olarak, birden fazla bileşen çeşidini destekleyebilir. Örneğin, dikkat çekmeyecek şekilde bazı rozetlerin soluk bir arka plan kullanmasını sağlayabilirsiniz.",
        },
        "c-badge-sizes": {
          title: "Boyutlar",
          description:
            "Rozetler, nerede kullanılacaklarına bağlı olarak birden fazla boyutta olabilir. Örneğin, pazarlama sayfalarında büyük boyut kullanılabilir.",
        },
        "c-badge-icon-support": {
          title: "Simge desteği",
          description:
            "Bir rozetin anlamını daha iyi açıklamak için metnin yanında bir simge görüntüleyebilirsiniz. Küçük rozetler için, simge içeriğinin hala tanınabilir olmasından emin olunmalıdır.",
        },
        "c-badge-dismiss": {
          title: "Kapatılabilir işlem",
          description:
            "Rozetler, seçili değerleri dinamik olarak göstermek için kullanılabilir ve kapatılabilecek bir yol olmalıdır.",
        },
        "c-badge-empty": {
          title: "Boş durum",
          description:
            "Rozetler, içeride herhangi bir metin içermeksizin kullanılabilir. Bu durumda, doğru şekli korumak için stillerini değiştirmek gerekebilir.",
        },
        "c-badge-positioning": {
          title: "Konumlandırma",
          description:
            "Bir bildirim göstergesi gibi bir durum rozeti olarak kullanıldığında, bunu ilgili öğelere göre konumlandırabilmelisiniz.",
        },
      },
    },

    "c-button": {
      title: "Buton",
      description: "Tek adımlı işlemler için kullanılan etkileşimli öğe.",
      checklist: {
        "c-button-colors": {
          title: "Renkler",
          description:
            "Butonlar ürününüzde çeşitli rolleri oynayabilir ve her rol için önceden belirlenmiş bir rengin olması, kullanıcıların anlamlarını anlamalarına yardımcı olmalıdır. Renkleri değiştirirken, metnin arka planla yeterli kontrast oranına sahip olduğundan emin olunmalıdır (WCAG AA standardına göre).",
        },
        "c-button-variants": {
          title: "Çeşitler",
          description:
            "Birden fazla buton kullanıyorsanız, birincil ve ikincil işlemler arasında ayrım yapılmalıdır. Butonlar, kullanıcı için farklı roller oynayabilir veya çeşitli yüzeylerde kullanılabilir ve görünümleri değişmelidir.",
        },
        "c-button-sizes": {
          title: "Boyutlar",
          description:
            "Bir butonun nerede kullanılacağına bağlı olarak birden fazla boyutta olabilir. Örneğin, yoğun alanlarda küçük boyut kullanılabilir.",
        },
        "c-button-icon": {
          title: "Simge desteği",
          description:
            "Simge, buton etiketinin yanında kullanıldığında butonun amacını kolayca iletebilir veya yetersiz alan olduğunda metin olmadan kullanılabilir. Yalnızca simge ile kullanıldığında erişilebilirlik etiketinin sağlandığından emin olunmalıdır.",
        },
        "c-button-hover": {
          title: "Üzerine gelme durumu",
          description:
            "Fare imleciyle üzerine gelindiğinde butonun etkileşimli olduğu açıkça gösterilmelidir.",
        },
        "c-button-active": {
          title: "Etkin durum",
          description:
            "Butona basıldığında, bir değer seçmek veya sayfadaki diğer öğeleri değiştirmek için görsel bir işaret sağlanmalıdır.",
        },
        "c-button-loading": {
          title: "Yükleniyor durumu",
          description:
            "Kullanıcıların bir butona bastıktan sonra sonuç için beklemesi gerektiği durumları belirtmelidir. Bu durumu göstermek için bir dönme simgesi kullanılıyorsa, simgenin orijinal buton genişliğini veya yüksekliğini değiştirmemesine dikkat edilmelidir.",
        },
        "c-button-disabled": {
          title: "Devre dışı durum",
          description:
            "Butonun etkileşimli olmadığını ve basılmasını engellediğini görsel olarak göstermelidir.",
        },
        "c-button-a11y-role": {
          title: "Erişilebilirlik rolü",
          description:
            "Buton, buton veya bağlantı erişilebilirlik rollerini doğru bir şekilde bildirmeli ve özelliklere göre otomatik olarak çözümlenmelidir.",
        },
        "c-button-a11y-focus": {
          title: "Odak göstergesi",
          description:
            "Buton, klavye veya yardımcı teknolojiler kullanılarak odaklandığında görünür bir odak göstergesi olmalıdır.",
        },
      },
    },
    "c-breadcrumbs": {
      title: "Ekmek Kırıntısı (Breadcrumbs)",
      description:
        "Kullanıcının mevcut sayfanın konumunu anlamasına ve üst sayfalara geri dönmesine yardımcı olan üst düzey ürün gezinmesi.",
      checklist: {
        "c-breadcrumbs-icon": {
          title: "Simge desteği",
          description:
            "Simge, ekmek kırıntısı öğelerinin bağlandığı sayfaların rollerini iletmeye yardımcı olur. Genellikle, rastgele öğeler için değil, sürekli olarak kullanılmalarını sağlamak önemlidir.",
        },
        "c-breadcrumbs-disabled": {
          title: "Devre dışı durum",
          description:
            "Listedeki her öğe ayrı ayrı devre dışı bırakılabilir, böylece kullanıcıların ilgili sayfaya gezinmesi engellenir.",
        },
        "c-breadcrumbs-collapsed": {
          title: "Daraltılmış durum",
          description:
            "Ekmek kırıntısı öğeleri üst öğe içine sığmazsa, liste daraltmayı desteklemeli ve kullanıcıya ilgili öğeleri görünür tutmalıdır.",
        },
        "c-breadcrumbs-separator": {
          title: "Özel ayraç",
          description:
            "Ekmek kırıntısı listesindeki öğeler, kullanım bağlamına göre farklı ayraç stillerini kullanabilir.",
        },
      },
    },
    "c-calendar": {
      title: "Takvim (Calendar)",
      description:
        "Bir veya daha fazla ayda günleri gösteren ve kullanıcıların tek bir tarih veya tarih aralığı seçmesine izin veren ızgara.",
      checklist: {
        "c-calendar-modes": {
          title: "Görüntüleme modları",
          description:
            "Takvim, çeşitli ürün alanlarında ve görüntüleme alanlarında kullanılabilir. Birden fazla ayı veya dikey bir düzeni görüntülemek için farklı görüntüleme modlarını desteklemek önemlidir.",
        },
        "c-calendar-selected": {
          title: "Seçili durum",
          description:
            "Takvim, tek bir tarihi ve bir seçim aralığını desteklemelidir. Seçilen tarihler görsel olarak vurgulanmalı ve seçilen tarihler arasındaki aralık kullanıcılar tarafından görülebilmelidir.",
        },
        "c-calendar-month-selection": {
          title: "Ay seçimi",
          description:
            "Kullanıcıların daha uzun tarih aralıklarına geçişi kolaylaştırmak için takvim, görüntülenen ayları değiştirmek için kolay bir yol sağlamalıdır.",
        },
        "c-calendar-day-names": {
          title: "Gün adları",
          description:
            "Kullanıcıların tarih seçimini daha kolay yapabilmesi için tarih numaralarının yanı sıra haftanın kısa etiketlerini sağlamak önemlidir.",
        },
        "c-calendar-i18n": {
          title: "Uluslararasılaştırma",
          description:
            "Takvimler, ürün tarafından desteklenen tüm ülke bölgeleri için yerelleştirilmelidir. Bu, tarih biçimleri ve haftanın günlerinin doğru sıralanmasını içerir.",
        },
        "c-calendar-a11y-keyboard": {
          title: "Klavye gezinmesi",
          description:
            "Takvim tarihleri, klavye ve yardımcı teknolojilerle odaklanabilir olmalıdır. Tarihlerdeki daha fazla gezinme, klavye okları veya ekran okuyucu gezinme kullanılarak olmalı ve bir sütundan veya satırdan çıkılarak ay değiştirme desteği sağlamalıdır.",
        },
        "c-calendar-a11y-state": {
          title: "Durum bildirimi",
          description:
            "Seçilen tarihler, odaklandıklarında yardımcı teknolojiler tarafından bildirilmelidir.",
        },
      },
    },
    "c-card": {
      title: "Kart (Card)",
      description:
        "Konu ve ilgili eylemler hakkında bilgileri gruplamak için kullanılan bir kap.",
      checklist: {
        "c-card-composition": {
          title: "İçerik bileşimi",
          description:
            "İçerik alanı, diğer bileşenleri de içerecek şekilde esnek olmalıdır.",
        },
        "c-card-media-sections": {
          title: "Medya bölümleri",
          description:
            "Kartlar genellikle medya içeriğiyle birlikte kullanılır. En popüler seçeneklerden biri, içeriğin üzerinde tam genişlikte bir alanın veya kartın bir tarafında bir alanın bulunmasıdır.",
        },
        "c-card-actions": {
          title: "Ek eylemler",
          description:
            "Kartlar, genellikle kartın alt kısmında yer alan eylemlerle kullanılabilir, veya kartın kendisi tıklanabilir ve bir eylemi temsil edebilir.",
        },
        "c-card-responsive": {
          title: "Duyarlılık",
          description:
            "Mobil görünümlerde, kartlar genellikle içerik için alanı korumak için tam genişlikte olmalıdır.",
        },
        "c-card-groups": {
          title: "Kart grupları",
          description:
            "Birden çok kart, tek bir içerik bölümleri listesini temsil etmek için gruplandırılabilir.",
        },
      },
    },
    "c-carousel": {
      title: "Karousel (Carousel)",
      description:
        "Gruplanmış içeriği göstermek için kullanılan yatay kaydırılabilir alanlar.",
      checklist: {
        "c-carousel-navigation": {
          title: "Navigasyon kontrolleri",
          description:
            "Karousel, fare yerine dokunma olayları ile içeriğini gezinmek için erişilebilir olmalıdır.",
        },
        "c-carousel-composition": {
          title: "Öğe bileşimi",
          description:
            "Karousel öğelerinin içerik alanı, diğer bileşenleri de içerecek şekilde esnek olmalıdır.",
        },
        "c-carousel-item-size": {
          title: "Öğe boyutları",
          description:
            "Öğelerin düzeni, farklı içerik türlerini desteklemek için esnek olmalıdır. Mobil cihazlar için, görüntülenebilen alanı göstermek için karusel öğesinin bir kısmını göstermeye dikkat edin.",
        },
        "c-carousel-touch": {
          title: "Dokunma navigasyonu",
          description:
            "Karousel içeriği, dokunma olaylarını desteklemek için bir kaydırılabilir alan içinde olmalıdır.",
        },
        "c-carousel-responsive": {
          title: "Duyarlılık",
          description:
            "Karousel öğelerinin düzeni, mevcut alanın büyüklüğüne bağlı olarak ayarlamalar gerektirebilir.",
        },
        "c-carousel-a11y-keyboard-navigation": {
          title: "Klavye gezinmesi",
          description:
            "Klavye ve yardımcı teknolojileri kullanan kullanıcılar, navigasyon kontrollerine tıklamadan karusel içeriğini gezinebilmelidir.",
        },
      },
    },
    "c-checkbox": {
      title: "Onay Kutusu (Checkbox)",
      description:
        "Listeden bir veya birden fazla değer seçmek için kullanılan form alanı.",
      checklist: {
        "c-checkbox-label": {
          title: "Etiket",
          description:
            "Onay kutusu alanı ile bağlantılı bir metin etiket olmalıdır. Etikete tıklamak, onay kutusunu da seçmelidir. Etiket sayfada görüntülenmiyorsa, yardımcı teknolojiler yine de etiketi açıklamalıdır.",
        },
        "c-checkbox-checked": {
          title: "Seçili durum",
          description:
            "Onay kutusu seçildiğinde ve form gönderiminde kullanıldığında gösterilmelidir.",
        },
        "c-checkbox-error": {
          title: "Hata durumu",
          description:
            "Form doğrulamasında onay kutusu alanı ile ilgili bir hata oluştuğunda hata durumu kullanılmalıdır. Hatalı durum, farklı bir alan rengi ve metin hata mesajı ile gösterilmelidir.",
        },
        "c-checkbox-disabled": {
          title: "Devre dışı durum",
          description:
            "Devre dışı durum, onay kutusu etkileşimlerini engellemek ve gönderilen form değerlerinden kaldırmak için kullanılmalıdır.",
        },
        "c-checkbox-indeterminate": {
          title: "Belirsiz durum",
          description:
            "Onay kutusu, altında seçilebilir öğeleri olan durumları görsel olarak gösterebilir.",
        },
        "c-checkbox-group": {
          title: "Onay Kutusu Grubu",
          description:
            "Onay kutuları, aynı anda birden fazla değeri işlemek için gruplandırılabilir.",
        },
        "c-checkbox-a11y-keyboard": {
          title: "Klavye desteği",
          description:
            "Onay kutusu seçimleri, klavyeyle tetiklenmelidir. Bunun için doğal öğeler kullanmak, bu tür etkileşimleri otomatik olarak sağlar.",
        },
      },
    },
    "c-divider": {
      title: "Bölücü (Divider)",
      description: "Görsel içerik ayırma elemanı.",
      checklist: {
        "c-divider-direction": {
          title: "Yön",
          description:
            "Bölücüler, hem yatay hem de dikey içerik listelerini ayırmalıdır.",
        },
        "c-divider-a11y-role": {
          title: "Erişilebilirlik rolü",
          description:
            "Bölücü, düzen içinde dekoratif olmayan bir rol oynuyorsa, rolü yardımcı teknolojiler tarafından duyurulmalıdır.",
        },
      },
    },
    "c-dropdown": {
      title: "Açılır Menü (Dropdown)",
      description: "Kullanıcıların tetikleyebileceği bağlamsal eylemlerin listesi.",
      checklist: {
        "c-dropdown-composition": {
          title: "İçerik bileşimi",
          description:
            "Açılır menüler, bağlam menüleri, ürün gezintisi ve diğer amaçlar için kullanılabilir. İçerik alanı, diğer bileşenleri de içerecek şekilde esnek olmalıdır.",
        },
        "c-dropdown-hover": {
          title: "Üzerine gelme tetikleyici",
          description:
            "Açılır menü, içeriğini üzerine gelme olaylarıyla görüntülemeyi desteklemelidir. Aynı davranış, klavye kullanıcıları için tetikleyici odaklandığında da gerçekleşmelidir.",
        },
        "c-dropdown-positioning": {
          title: "Dinamik konumlandırma",
          description:
            "Açılır menü içeriği, tetikleyici öğenin ekran üzerindeki mevcut konumuna göre görüntülenmeli ve her zaman kullanıcı tarafından görülebilir olmalıdır.",
        },
        "c-dropdown-responsive": {
          title: "Duyarlılık",
          description:
            "Açılır menü içeriği, mobil cihazlarda masaüstünde olduğu gibi ekrana sığmazsa düzenlenmelidir.",
        },
        "c-dropdown-a11y-focus": {
          title: "Odak kapatma",
          description:
            "Açılır menü içeriği açıldığında, kullanıcı odakı içerik alanının içine almalı ve kapatıldığında odakı en son etkin öğeye geri dönmelidir.",
        },
        "c-dropdown-a11y-keyboard": {
          title: "Klavye gezinmesi",
          description:
            "Açılır menü, klavye ve yardımcı teknolojiler için erişilebilir olmalıdır. Kullanıcılar, içerik alanının dışına çıktıktan sonra açılır menüyü kapatmak için ayrı bir kapatma eylemi kullanabilmelidir.",
        },
      },
    },
    "c-icon": {
      title: "Simge (Icon)",
      description: "Görünümünü kontrol etmek için SVG varlıklarını saran bileşen.",
      checklist: {
        "c-icon-colors": {
          title: "Renkler",
          description:
            "Simge, tasarım sistemine ait renk değerlerini desteklemelidir. Ayrıca, ebeveyn öğesinden renk mirası alma özelliğini desteklemek iyi bir uygulamadır.",
        },
        "c-icon-sizes": {
          title: "Boyutlar",
          description:
            "Simge, ürününüzde tutarlı bir deneyim sağlamak için birkaç önceden tanımlanmış boyuta sahip olmalıdır. Bu boyut değerleri için tipografi eşlemeleri kullanılabilir, böylece metin boyutları ile uyumlu olacak şekilde ayarlanır.",
        },
        "c-icon-a11y-decoration": {
          title: "Etkileşim",
          description:
            "Simge, genellikle dekoratif öğeler olarak kullanılır. Bir simge etkileşimli olacak şekilde tasarlanmışsa, bu işlevsellik düğmeler, bağlantılar veya diğer etkileşimli bileşenler kullanılarak sağlanmalıdır.",
        },
      },
    },
    "c-image": {
      title: "Resim (Image)",
      description:
        "Resimleri görüntülemek ve davranışlarını kontrol etmek için kullanılan bir yardımcı bileşen.",
      checklist: {
        "c-image-sizes": {
          title: "Boyutlar",
          description:
            "Resim, desteklenen boyutlar açısından esnek olmalıdır. Yalnızca genişlik ve yükseklik desteği sağlamakla kalmamalı, aynı zamanda ebeveyn öğeye göre oranını dinamik olarak ölçeklendirecek şekilde en boy oranı desteği de eklemelisiniz.",
        },
        "c-image-fallback": {
          title: "Resim yedekleme",
          description:
            "Resim URL'si yanlış veya tanımsız olduğunda bir yedekleme görüntüsü gösterilmelidir. Bu, arka planı boş bir kutu, bir simge veya statik bir yer tutucu resim olabilir.",
        },
        "c-image-density": {
          title: "Ekran yoğunluğu desteği",
          description:
            "Ekran yoğunluğuna bağlı olarak, farklı boyutlarda birden fazla resim varlığını yüklemeyi desteklemeli ve kullanıcıya uygun olanı sunmalısınız.",
        },
        "c-image-a11y-alt": {
          title: "Alternatif metin",
          description:
            "Resim dekoratif değilse, içeriğini açıklayan bir alternatif metin sağlamalıdır.",
        },
      },
    },
    "c-link": {
      title: "Bağlantı (Link)",
      description:
        "Metin paragrafları içinde gezinme için kullanılan etkileşimli metin öğesi.",
      checklist: {
        "c-link-icon": {
          title: "Simge desteği",
          description:
            "Bir bağlantının yanında simge kullanılabilir ve simgeler metin etiketi olmadan bir bağlantı içinde kullanılmamalıdır.",
        },
        "c-link-colors": {
          title: "Renkler",
          description:
            "Bağlantılar, ürününüzde farklı rolleri oynayabilir ve her rol için önceden tanımlanmış bir renge sahip olmak, kullanıcıların anlamalarına yardımcı olabilir. Bağlantı, bir metin öğesi olduğu için, diğer metin içeriğiyle aynı renk mirasını otomatik olarak alabilmelidir.",
        },
        "c-link-disabled": {
          title: "Devre dışı durum",
          description:
            "Görsel olarak bağlantının etkileşime geçilemediğini göstermeli ve tıklanmasını engellemelidir.",
        },
        "c-link-font-inheritance": {
          title: "Yazı tipi mirası",
          description:
            "Bağlantılar, bir metin öğesi olarak kullanıldığında tipografi stillerini miras alabilmelidir.",
        },
        "c-link-multiline": {
          title: "Çok satırlı görüntü",
          description:
            "Metin paragrafı içinde kullanıldığında, bağlantılar çok satırlı görüntüyü desteklemelidir ve metin akışını bozmamalıdır.",
        },
        "c-link-a11y-role": {
          title: "Erişilebilirlik rolü",
          description:
            "Bağlantılar, düğme veya bağlantı erişilebilirlik rollerini doğru bir şekilde duyurmalı ve bu özelliklere dayalı olarak otomatik olarak çözümlenmelidir.",
        },
      },
    },
    "c-list": {
      title: "Liste (List)",
      description: "Öğelerin bir listesini göstermek için kullanılır.",
      checklist: {
        "c-list-order": {
          title: "Sıralama",
          description:
            "Liste öğeleri, benzer şekillerde sıralamaları ve türleri kullanarak sıralanabilir.",
        },
        "c-list-composition": {
          title: "İçerik bileşimi",
          description:
            "Liste öğesi içerik alanları, diğer bileşenleri de içerecek şekilde esnek olmalıdır.",
        },
        "c-list-a11y-role": {
          title: "Erişilebilirlik rolü",
          description:
            "Yardımcı teknolojiler, doğru rol ve görüntülenen öğe sayısı ile listeleri duyurmalıdır.",
        },
      },
    },
    "c-loading-indicator": {
      title: "Yükleniyor Göstergesi (Loading Indicator)",
      description:
        "Uzun süren veya birkaç adımdan oluşan bir görev için ilerlemeyi ileten animasyonlu bir öğe.",
      checklist: {
        "c-loading-indicator-colors": {
          title: "Renkler",
          description:
            "Yükleniyor göstergeleri, çeşitli rollerdeki öğelerin içine yerleştirilebilir ve onların renk şemasını takip etmelidir.",
        },
        "c-loading-indicators-sizes": {
          title: "Boyutlar",
          description:
            "Yükleniyor göstergeleri, gösterildikleri alana bağlı olarak birden fazla boyut sağlayabilir.",
        },
        "c-loading-indicator-time": {
          title: "Yükleme süresi",
          description:
            "Bazı durumlarda, bekleme süresi belirlenemez. Yükleniyor göstergesi, yükleme tamamlandığında veya bir hata oluştuğunda gösterilmelidir. Diğer durumlarda, yükleme süresinin bitimine kadar kalan zamanı göstermek daha iyi olabilir.",
        },
        "c-loading-indicator-a11y-reduced-motion": {
          title: "Azaltılmış hareket",
          description:
            "Yükleniyor göstergesi, sistem hareket ayarları ile senkronize olmalı ve azaltılmış hareket ayarları etkin olduğunda animasyon hızını azaltmalıdır.",
        },
        "c-loading-indicator-a11y-label": {
          title: "Erişilebilirlik etiketi",
          description:
            "Yükleniyor göstergesi yalnızca bağımsız bir göstergesi ise, yüklenmekte olan içerik alanı için erişilebilirlik etiketi sağlanmalıdır.",
        },
      },
    },
    "c-modal": {
      title: "Modal",
      description:
        "Ana içeriğin önünde görünen ve kritik bilgi veya etkileşimli içerik sağlayan bir bileşen.",
      checklist: {
        "c-modal-composition": {
          title: "İçerik bileşimi",
          description:
            "Ana içerik alanı, diğer bileşenleri de içerecek şekilde esnek olmalıdır.",
        },
        "c-modal-actions": {
          title: "Ek eylemler",
          description:
            "Modal içindeki içerik, etkileşimli olabileceğinden, eylem öğeleri için bir alan sağlamak önemlidir. Bu alan genellikle modal kutusunun altında bulunur.",
        },
        "c-modal-close": {
          title: "Kapatma eylemi",
          description:
            "Modal, açık olduğunda içeriği engellediğinden, basit bir kapatma yolunun olması önemlidir. Bu ya ayrı bir kapatma düğmesi olabilir veya ek eylemlerden biri olabilir.",
        },
        "c-modal-positioning": {
          title: "Konumlandırma",
          description:
            "Modal, ekranın ortasında konumlandırılabilir veya ekranın her iki yanında kayan paneller olarak görüntülenebilir.",
        },
        "c-modal-sizes": {
          title: "Boyutlar",
          description:
            "Modalin içinde gösterilecek içeriğe göre modal yüksekliğini ve genişliğini değiştirme desteği sağlamalısınız.",
        },
        "c-modal-a11y-focus": {
          title: "Odak hapsi",
          description:
            "Modal açıldığında, kullanıcı odaklanabilir öğe, içerik alanının ilk odaklanabilir öğesine taşınmalı ve kapatıldığında odak en son etkin öğeye geri dönmelidir.",
        },
        "c-modal-a11y-keyboard": {
          title: "Klavye gezinmesi",
          description:
            "Modali kapatmak için Esc tuşuna basarak kapatabilmek ve modal kutusunun içindeki tüm odaklanabilir öğelere klavye gezinmesi ile erişilebilir olması önemlidir.",
        },
        "c-modal-a11y-labels": {
          title: "Başlık ve alt başlık etiketleme",
          description:
            "Modaller, doğru erişilebilirlik rolünü kullanmalı ve başlık ve alt başlık öğeleri tarafından etiketlenmelidir. Eğer görünür bir başlık veya alt başlık yoksa, bunun yerine bir erişilebilirlik etiketi kullanılabilir.",
        },
      },
    },
    "c-pagination": {
      title: "Sayfalandırma (Pagination)",
      description: "Bir sayfa aralığından seçim yapmayı sağlar.",
      checklist: {
        "c-pagination-selected": {
          title: "Seçili sayfa durumu",
          description:
            "Seçili sayfayı liste içinde görsel olarak vurgulayın ve etkileşime geçilemeyecek hale getirin.",
        },
        "c-pagination-ranges": {
          title: "Sayfa aralığı",
          description:
            "Seçilen sayfanın etrafında render edilecek sayfa aralıklarını tanımlayın. Bu, sadece sınırlı sayıda sayfayı render etmenize, ancak kullanıcıların birer birer gitmekten daha hızlı gezinmelerine olanak tanır.",
        },
        "c-pagination-amount": {
          title: "Sayfa başına öğe sayısı",
          description:
            "Sayfalara bölünecek öğe sayısını seçme olanağı sağlayın.",
        },
        "c-pagination-indeterminate": {
          title: "Belirsiz sayfa sayısı",
          description:
            "Toplamda kaç sayfa olduğu önceden bilinmiyorsa, sayfaları bireysel olarak gezinmek için farklı bir görüntüleme modu kullanın.",
        },
        "c-pagination-a11y-label": {
          title: "Tam sayfa etiketi bildirimleri",
          description:
            "Sayfalandırma, yardımcı teknolojiler için her sayfa için açıklayıcı, dinamik etiketler sağlamalıdır, yalnızca numarayı duyurmak yeterli olmamalıdır.",
        },
        "c-pagination-a11y-state": {
          title: "Durum bildirimi",
          description:
            "Sayfalandırma, seçili sayfa odaklandığında bildirimde bulunmalıdır.",
        },
      },
    },
    "c-progress": {
      title: "İlerleme Çubuğu (Progress Bar)",
      description:
        "Uzun süren bir iş veya birkaç adımdan oluşan bir görev için ilerlemeyi gösteren bir çubuk.",
      checklist: {
        "c-progress-label": {
          title: "Etiket",
          description:
            "İlerleme çubuğunun ne hakkında olduğunu açıklayan bir etiketin görsel olarak desteklenmesini sağlayın.",
        },
        "c-progress-sizes": {
          title: "Boyutlar",
          description:
            "Yükleniyor göstergeleri, gösterildikleri alana bağlı olarak birden fazla boyut sağlayabilir.",
        },
        "c-progress-duration": {
          title: "Süre",
          description:
            "Bazı durumlarda, bekleme süresi belirlenemez. Yükleniyor göstergesi, yükleme tamamlandığında veya bir hata oluştuğunda gösterilmelidir. Diğer durumlarda, yükleme süresinin bitimine kadar kalan zamanı göstermek daha iyi olabilir.",
        },
        "c-progress-a11y-label": {
          title: "Erişilebilirlik etiketi",
          description:
            "Arayüzde etiket gösterilemiyorsa, bir erişilebilirlik etiketi eklemek için destek sağlamalısınız.",
        },
      },
    },
    "c-radio": {
      title: "Seçenek Düğmesi (Radio)",
      description:
        "Bir listeden tek bir seçeneği seçmek için kullanılan form alanı.",
      checklist: {
        "c-radio-label": {
          title: "Etiket",
          description:
            "Seçenek düğmesiyle bağlantılı bir metin etiketi olmalıdır. Etikete tıklamak seçeneği de seçmelidir. Etiket sayfada görüntülenmiyorsa bile yardımcı teknolojiler onu duyurmalıdır.",
        },
        "c-radio-checked": {
          title: "Seçili durum",
          description:
            "Seçenek düğmesi seçildiğinde ve değeri form gönderiminde kullanılacağında gösterilir.",
        },
        "c-radio-error": {
          title: "Hata durumu",
          description:
            "Form doğrulamasında hata seçenek düğmesiyle ilgiliyse hata durumunu kullanın. Farklı bir alan renginin yanında her zaman bir hata metni de gösterin.",
        },
        "c-radio-disabled": {
          title: "Devre dışı durum",
          description:
            "Seçenek düğmesiyle etkileşimi engellemek ve değerini gönderilen form değerlerinden çıkarmak için devre dışı durumu kullanın.",
        },
        "c-radio-group": {
          title: "Seçenek düğmesi grubu",
          description:
            "Seçenek düğmeleri her zaman grup halinde kullanılır. Aksi halde düğmelerden biri seçildikten sonra seçim değiştirilemez.",
        },
        "c-radio-a11y-keyboard": {
          title: "Klavye desteği",
          description:
            "Seçim klavyeyle de yapılabilmelidir. Bunun için yerel (native) öğeler kullanmak bu etkileşimi otomatik olarak sağlar.",
        },
      },
    },
    "c-select": {
      title: "Seçim Kutusu (Select)",
      description:
        "Bir seçenek listesinden tek bir değer seçmeyi sağlayan form alanı.",
      checklist: {
        "c-select-label": {
          title: "Etiket",
          description:
            "Seçim kutusuyla bağlantılı metin etiketleri kullanıcılara ek bağlam sağlar. Etikete tıklamak seçim listesini de açmalıdır.",
        },
        "c-select-error": {
          title: "Hata durumu",
          description:
            "Form doğrulamasında hata yalnızca seçim kutusuyla ilgiliyse hata durumunu kullanın. Daha iyi erişilebilirlik için ayrıca bir hata simgesi gösterin.",
        },
        "c-select-disabled": {
          title: "Devre dışı durum",
          description:
            "Seçim kutusuyla etkileşimi engellemek ve değerini gönderilen form değerlerinden çıkarmak için devre dışı durumu kullanın.",
        },
        "c-select-placeholder": {
          title: "Yer tutucu",
          description:
            "Hiçbir değer seçilmediğinde bir yer tutucu değer gösterin. Kullanıcıların seçimi varsayılana döndürebilmesi için de aynı yer tutucuyu kullanabilirsiniz.",
        },
        "c-select-helper": {
          title: "Yardımcı metin",
          description:
            "Seçim kutusunun amacı ve seçimle ilgili gereksinimler hakkında kullanıcılara ek bağlam sağlayın.",
        },
        "c-select-icon": {
          title: "Simge desteği",
          description:
            "Alanın başında, bileşenin amacını veya seçili değeri anlatan bir simge için yer ayırın.",
        },
        "c-select-prefix": {
          title: "Ön ek",
          description:
            "Seçimi kullanıcı için daha anlaşılır kılacak özel içeriğe yer ayırın. Örneğin ülke kodu seçiminde ülke bayraklarını gösterebilirsiniz.",
        },
        "c-select-sizes": {
          title: "Boyutlar",
          description:
            "Seçim kutusu, kullanılacağı yere göre birden fazla boyutta sunulabilir. Örneğin uygulamanızın yoğun alanlarında küçük boyutu kullanabilirsiniz.",
        },
        "c-select-a11y-label": {
          title: "Erişilebilirlik etiketi",
          description:
            "Seçim kutusu için görünür bir metin etiketi sunmuyorsanız, bileşenin amacını açıklayan bir erişilebilirlik etiketi ekleyin.",
        },
      },
    },
    "c-skeleton": {
      title: "İskelet (Skeleton)",
      description:
        "Verileri yüklenirken sayfa öğelerinin yerini tutan bileşen.",
      checklist: {
        "c-skeleton-sizes": {
          title: "Boyutlar",
          description:
            "İskelet, tasarım sisteminizdeki farklı boyutlardaki bileşenlere uyum sağlamalıdır. Böylece veriler yüklendiğinde gereksiz düzen kaymaları önlenir.",
        },
        "c-skeleton-shapes": {
          title: "Şekiller",
          description:
            "İskelet, tasarım sisteminizdeki farklı şekillerdeki bileşenlere uyum sağlamalıdır. Böylece yükleme durumu, bileşenlerin gerçek düzeniyle örtüşür.",
        },
        "c-skeleton-composition": {
          title: "Bileşim",
          description:
            "Basit iskeletleri birleştirerek daha gelişmiş düzenler oluşturabilirsiniz. Uygulama arayüzünüzü iskeletlerle birebir eşleştirmeniz gerekmez.",
        },
        "c-skeleton-a11y-motion": {
          title: "Azaltılmış hareket",
          description:
            "Kullanıcı azaltılmış hareketi tercih ediyorsa animasyonu azaltın veya tamamen kaldırın.",
        },
      },
    },
    "c-switch": {
      title: "Anahtar (Switch)",
      description:
        "Tek bir öğenin durumunu anında değiştirmek için kullanılan bileşen.",
      checklist: {
        "c-switch-label": {
          title: "Etiket",
          description:
            "Anahtarla bağlantılı bir metin etiketi olmalıdır. Etikete tıklamak anahtarın durumunu da değiştirmelidir. Etiket sayfada görüntülenmiyorsa bile yardımcı teknolojiler onu duyurmalıdır.",
        },
        "c-switch-checked": {
          title: "Seçili durum",
          description:
            "Anahtar açıldığında ve bağlı olduğu işlev etkinleştiğinde gösterilir. Anahtar çoğunlukla, seçildiği anda verileri güncellemek için kullanılır.",
        },
        "c-switch-disabled": {
          title: "Devre dışı durum",
          description:
            "Anahtarla etkileşimi engellemek için devre dışı durumu kullanın.",
        },
        "c-switch-a11y-keyboard": {
          title: "Klavye gezinmesi",
          description:
            "Anahtar klavyeyle de değiştirilebilmelidir. Bunun için yerel (native) öğeler kullanmak bu etkileşimi otomatik olarak sağlar.",
        },
        "c-switch-a11y-label": {
          title: "Erişilebilirlik etiketi",
          description:
            "Anahtar için görünür bir metin etiketi sunmuyorsanız, bileşenin amacını açıklayan bir erişilebilirlik etiketi ekleyin.",
        },
      },
    },
    "c-tabs": {
      title: "Sekmeler (Tabs)",
      description:
        "Birden fazla sayfa veya içerik bölümü arasında gezinmeyi sağlayan bileşen.",
      checklist: {
        "c-tabs-composition": {
          title: "İçerik bileşimi",
          description:
            "İçerik alanı, diğer bileşenler dahil farklı içerik türlerini destekleyecek kadar esnek olmalıdır.",
        },
        "c-tabs-variants": {
          title: "Çeşitler",
          description:
            "Sekmeler, farklı kullanım bağlamları için birden fazla çeşidi destekleyebilir. Örneğin doğrudan sayfada hap (pill) biçiminde, kartların içinde ise altı çizili olarak gösterilebilir.",
        },
        "c-tabs-selected": {
          title: "Seçili durum",
          description:
            "Sekmeler her zaman panellerinden birinin içeriğini gösterdiği için, sekme tetikleyicilerinden biri her zaman seçili ve görsel olarak vurgulanmış olmalıdır.",
        },
        "c-tabs-disabled": {
          title: "Devre dışı durum",
          description:
            "Kullanıcıların belirli bir sekme paneline geçmesini önlemek için sekme tetikleyicileri devre dışı bırakılabilir.",
        },
        "c-tabs-icon": {
          title: "Simge desteği",
          description:
            "Her sekmenin anlamını daha iyi anlatmak için tetikleyici metninin yanında bir simge gösterebilirsiniz.",
        },
        "c-tabs-equal": {
          title: "Eşit genişlikte düzen",
          description:
            "Sekmeler, içinde bulundukları alanın tüm genişliğini kaplıyorsa tetikleyiciler yatayda eşit yer kaplayacak şekilde genişletilebilir.",
        },
        "c-tabs-a11y-keyboard": {
          title: "Klavye desteği",
          description:
            "Sekmeler klavyeyle kullanılırken ok tuşları önceki ve sonraki panele geçişi sağlamalıdır. Home ve End tuşları da sırasıyla ilk ve son paneli seçmelidir.",
        },
      },
    },
    "c-text-area": {
      title: "Metin Alanı (Text Area)",
      description:
        "Çok satırlı metin girmek ve düzenlemek için kullanılan form alanı.",
      checklist: {
        "c-text-area-label": {
          title: "Etiket",
          description:
            "Metin alanıyla bağlantılı metin etiketleri kullanıcılara ek bağlam sağlar. Etikete tıklamak odağı alana taşımalıdır.",
        },
        "c-text-area-error": {
          title: "Hata durumu",
          description:
            "Form doğrulamasında hata yalnızca metin alanıyla ilgiliyse hata durumunu kullanın.",
        },
        "c-text-area-disabled": {
          title: "Devre dışı durum",
          description:
            "Metin alanıyla etkileşimi engellemek ve değerini gönderilen form değerlerinden çıkarmak için devre dışı durumu kullanın.",
        },
        "c-text-area-placeholder": {
          title: "Yer tutucu",
          description:
            "Metin alanı boşken bir yer tutucu değer gösterin. Yer tutucunun etiketin yerine kullanılmadığından emin olun.",
        },
        "c-text-area-helper": {
          title: "Yardımcı metin",
          description:
            "Metin alanının amacı ve beklenen değerle ilgili gereksinimler hakkında kullanıcılara ek bağlam sağlayın.",
        },
        "c-text-area-sizes": {
          title: "Boyutlar",
          description:
            "Metin alanı, kullanılacağı yere göre birden fazla boyutta sunulabilir. Örneğin pazarlama sayfalarındaki formlarda büyük boyutu kullanabilirsiniz.",
        },
        "c-text-area-a11y-label": {
          title: "Erişilebilirlik etiketi",
          description:
            "Metin alanı için görünür bir metin etiketi sunmuyorsanız, bileşenin amacını açıklayan bir erişilebilirlik etiketi ekleyin.",
        },
      },
    },
    "c-text-field": {
      title: "Metin Kutusu (Text Field)",
      description:
        "Tek satırlık metin girmek ve düzenlemek için kullanılan form alanı.",
      checklist: {
        "c-text-field-label": {
          title: "Etiket",
          description:
            "Metin kutusuyla bağlantılı metin etiketleri kullanıcılara ek bağlam sağlar. Etikete tıklamak odağı alana taşımalıdır.",
        },
        "c-text-field-error": {
          title: "Hata durumu",
          description:
            "Form doğrulamasında hata yalnızca metin kutusuyla ilgiliyse hata durumunu kullanın.",
        },
        "c-text-field-disabled": {
          title: "Devre dışı durum",
          description:
            "Metin kutusuyla etkileşimi engellemek ve değerini gönderilen form değerlerinden çıkarmak için devre dışı durumu kullanın.",
        },
        "c-text-field-placeholder": {
          title: "Yer tutucu",
          description:
            "Metin kutusu boşken bir yer tutucu değer gösterin. Yer tutucunun etiketin yerine kullanılmadığından emin olun.",
        },
        "c-text-field-helper": {
          title: "Yardımcı metin",
          description:
            "Metin kutusunun amacı ve beklenen değerle ilgili gereksinimler hakkında kullanıcılara ek bağlam sağlayın.",
        },
        "c-text-field-icon": {
          title: "Simge desteği",
          description:
            "Alanın başında, bileşenin amacını veya girilen değeri anlatan bir simge için yer ayırın.",
        },
        "c-text-field-affix": {
          title: "Ön ek / Son ek",
          description:
            "Alanı kullanıcı için daha anlaşılır kılacak özel içeriğe yer ayırın. Örneğin kredi kartı numarası girilen metin kutusunda ödeme sağlayıcılarını gösterebilirsiniz.",
        },
        "c-text-field-sizes": {
          title: "Boyutlar",
          description:
            "Metin kutusu, kullanılacağı yere göre birden fazla boyutta sunulabilir. Örneğin pazarlama sayfalarındaki formlarda büyük boyutu kullanabilirsiniz.",
        },
        "c-text-field-a11y-label": {
          title: "Erişilebilirlik etiketi",
          description:
            "Metin kutusu için görünür bir metin etiketi sunmuyorsanız, bileşenin amacını açıklayan bir erişilebilirlik etiketi ekleyin.",
        },
      },
    },
    "c-toast": {
      title: "Anlık Bildirim (Toast)",
      description:
        "Sayfa içeriğinin üzerinde gösterilen bildirim mesajı veya bilgi.",
      checklist: {
        "c-toast-composition": {
          title: "İçerik bileşimi",
          description:
            "İçerik alanı, diğer bileşenler dahil farklı içerik türlerini destekleyecek kadar esnek olmalıdır.",
        },
        "c-toast-colors": {
          title: "Renkler",
          description:
            "Anlık bildirim, gösterdiği mesajın rolüne göre birden fazla renkte sunulabilir. Örneğin hata bildirimleri kırmızı olabilir.",
        },
        "c-toast-icon": {
          title: "Simge desteği",
          description:
            "Bildirimin başında, amacını anlatan bir simge için yer ayırın.",
        },
        "c-toast-timeout": {
          title: "Zaman aşımı",
          description:
            "Anlık bildirimler genellikle belirli bir süre sonra kapanır. Bu sürenin kullanıcıların mesajı okuyabileceği kadar uzun olduğundan emin olun. Zaman aşımı yoksa bildirimi kapatacak bir düğme ekleyin.",
        },
        "c-toast-stacking": {
          title: "Yığılma",
          description:
            "Birden fazla bildirim tetiklendiğinde, ekranı kalabalıklaştırmamak için bunları üst üste yığın.",
        },
        "c-toast-action": {
          title: "Ek eylem",
          description:
            "Bildirimlerdeki eylemler, bildirimin amacıyla ilgili olmalıdır. Örneğin kullanıcıya bir içeriğin silindiğini bildiriyorsanız, bir eylem öğesi bu işlemi geri almasını sağlayabilir.",
        },
        "c-toast-a11y-focus": {
          title: "Odak yönetimi",
          description:
            "Bildirimde eylemler varsa bunlara klavyeyle odaklanılabilmeli ve eylemler klavyeyle tetiklenebilmelidir. Odak bildirimin içindeyken zaman aşımı devre dışı kalmalıdır.",
        },
        "c-toast-a11y-motion": {
          title: "Azaltılmış hareket",
          description:
            "Kullanıcı azaltılmış hareketi tercih ediyorsa animasyonu azaltın veya tamamen kaldırın.",
        },
      },
    },
    "c-tooltip": {
      title: "İpucu (Tooltip)",
      description:
        "Bir öğenin üzerine gelindiğinde veya öğeye odaklanıldığında gösterilen bağlamsal metin.",
      checklist: {
        "c-tooltip-positioning": {
          title: "Konumlandırma",
          description:
            "İpucu varsayılan konumunda görünüm alanına sığmıyorsa konumunun dinamik olarak değiştiğinden emin olun.",
        },
        "c-tooltip-timeout": {
          title: "Gecikme",
          description:
            "Kullanıcı imlecini ekranda gezdirirken ipuçlarının açılmaması için ipucunu göstermeden önce kısa bir süre bekleyin.",
        },
        "c-tooltip-a11y-keyboard": {
          title: "Klavye desteği",
          description:
            "İpuçlarına yalnızca fareyle üzerine gelindiğinde değil, tetikleyici öğeye odaklanıldığında da erişilebilmelidir.",
        },
      },
    },
  },
};
