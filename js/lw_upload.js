 
 






const lwLang = (document.documentElement.getAttribute('lang') || 'en').slice(0, 2).toLowerCase();
const LW_I18N = {
  ar: { limit_left: 'لا يزال بإمكانك رفع {n} من الملفات اليوم.', upload_first_cta: 'ارفع أول {n} من الملفات الآن', too_large_title: 'أكبر من 4 جيجابايت؟ أرسله مجانًا بحساب', too_large_body: 'بدون حساب يمكنك إرسال حتى 4 جيجابايت في المرة الواحدة. يرسل حساب LimeWire المجاني حتى 20 جيجابايت في كل عملية نقل ويُبقي الروابط 7 أيام. سجّل الدخول، ثم اختر الملف مرة أخرى. الخطط المدفوعة تقبل حتى 500 جيجابايت.', switch_cta: 'انتقل إلى LimeWire', redirect: 'جارٍ تحويلك إلى LimeWire ...', failed_title: 'تعذّر رفع الملف', limit_title: 'بلغت الحد اليومي', limit_files_body: 'يمكن إرسال {n} ملف يوميًا من العنوان نفسه بدون حساب. يُعاد ضبط العدّاد الساعة 00:00 بتوقيت UTC. حساب LimeWire يرفع هذا الحد.', limit_bytes_body: 'استُنفد الحجم اليومي للرفع من هذا العنوان ({limit}). يُعاد ضبط العدّاد الساعة 00:00 بتوقيت UTC. حساب LimeWire يرفع هذا الحد.', retry_cta: 'إعادة المحاولة', unreadable_body: 'تعذّرت قراءة هذا الملف من جهازك — ربما تغيّر أو نُقل أو ما زال يُزامَن من السحابة. احفظه على جهازك ثم اختره مرة أخرى.', ready_title: 'رابطك جاهز', ready_opened: 'فُتح في LimeWire في علامة تبويب جديدة. هذه الصفحة تبقى مفتوحة لإرسال المزيد.', ready_open_cta: 'افتح الرابط في LimeWire', ready_body: 'رابطك جاهز في LimeWire: افتحه لنسخه ومشاركته.', done_cta: 'تم', limit_nearby: 'الإرسال إلى جهاز قريب بلا حدود.', too_large_cta: 'سجّل الدخول مجانًا', too_large_plans: 'عرض الخطط', hourly_title: 'عدد كبير جدًا من التحميلات خلال هذه الساعة', hourly_body: 'بدأت تحميلات كثيرة جدًا من شبكتك خلال الساعة الماضية. انتظر ساعة ثم حاول مرة أخرى.', intercepted_body: 'حظر جدار حماية أو وكيل أو برنامج مكافحة فيروسات في شبكتك هذا التحميل قبل أن يصل إلينا. جرّب شبكة أخرى، مثل بيانات الهاتف، أو اسأل مسؤول الشبكة.' },
  bn: { limit_left: 'আজ আপনি আরও {n}টি ফাইল আপলোড করতে পারবেন।', upload_first_cta: 'এখনই প্রথম {n}টি ফাইল আপলোড করুন', too_large_title: '4 GB-এর বেশি? অ্যাকাউন্ট দিয়ে বিনামূল্যে পাঠান', too_large_body: 'অ্যাকাউন্ট ছাড়া একবারে 4 GB পর্যন্ত পাঠানো যায়। বিনামূল্যের LimeWire অ্যাকাউন্ট প্রতি ট্রান্সফারে 20 GB পর্যন্ত পাঠায় এবং লিঙ্ক 7 দিন রাখে। সাইন ইন করুন, তারপর ফাইলটি আবার বেছে নিন। পেইড প্ল্যানে 500 GB পর্যন্ত।', switch_cta: 'LimeWire-এ যান', redirect: 'আপনাকে LimeWire-এ নিয়ে যাওয়া হচ্ছে ...', failed_title: 'আপলোড ব্যর্থ হয়েছে', limit_title: 'দৈনিক সীমা শেষ', limit_files_body: 'অ্যাকাউন্ট ছাড়া একই ঠিকানা থেকে দিনে {n}টি ফাইল পাঠানো যায়। কাউন্টার ০০:০০ UTC-তে রিসেট হয়। LimeWire অ্যাকাউন্টে সীমা বেশি।', limit_bytes_body: 'এই ঠিকানা থেকে দৈনিক আপলোডের আয়তন শেষ ({limit})। কাউন্টার ০০:০০ UTC-তে রিসেট হয়। LimeWire অ্যাকাউন্টে সীমা বেশি।', retry_cta: 'আবার চেষ্টা করুন', unreadable_body: 'আপনার ডিভাইস থেকে এই ফাইলটি আর পড়া যাচ্ছে না — এটি হয়তো বদলেছে, সরানো হয়েছে বা এখনও ক্লাউড থেকে সিঙ্ক হচ্ছে। ফাইলটি ডিভাইসে সেভ করে আবার বেছে নিন।', ready_title: 'আপনার লিংক তৈরি', ready_opened: 'LimeWire নতুন ট্যাবে খুলেছে। আরও পাঠাতে এই পেজটি খোলা থাকছে।', ready_open_cta: 'LimeWire-এ লিংক খুলুন', ready_body: 'আপনার লিংক LimeWire-এ তৈরি: কপি ও শেয়ার করতে খুলুন।', done_cta: 'হয়ে গেছে', limit_nearby: 'কাছের ডিভাইসে পাঠাতে কোনো সীমা নেই।', too_large_cta: 'বিনামূল্যে সাইন ইন করুন', too_large_plans: 'প্ল্যান দেখুন', hourly_title: 'এই ঘণ্টায় অনেক বেশি আপলোড', hourly_body: 'গত এক ঘণ্টায় আপনার নেটওয়ার্ক থেকে অনেক বেশি আপলোড শুরু হয়েছে। এক ঘণ্টা অপেক্ষা করে আবার চেষ্টা করুন।', intercepted_body: 'আপনার নেটওয়ার্কের কোনো ফায়ারওয়াল, প্রক্সি বা অ্যান্টিভাইরাস এই আপলোডটি আমাদের কাছে পৌঁছানোর আগেই আটকে দিয়েছে। অন্য নেটওয়ার্ক, যেমন মোবাইল ডেটা, চেষ্টা করুন অথবা নেটওয়ার্ক অ্যাডমিনিস্ট্রেটরকে জিজ্ঞেস করুন।' },
  de: { limit_left: 'Heute kannst du noch {n} Dateien hochladen.', upload_first_cta: 'Die ersten {n} Dateien jetzt hochladen', too_large_title: 'Mehr als 4 GB? Mit Konto kostenlos senden', too_large_body: 'Ohne Konto kannst du bis zu 4 GB auf einmal senden. Ein kostenloses LimeWire-Konto sendet bis zu 20 GB pro Übertragung und hält Links 7 Tage lang aktiv. Melde dich an und wähle die Datei dann erneut aus. Bezahlte Tarife nehmen bis zu 500 GB an.', switch_cta: 'Zu LimeWire wechseln', redirect: 'Du wirst zu LimeWire weitergeleitet ...', failed_title: 'Upload fehlgeschlagen', limit_title: 'Tageslimit erreicht', limit_files_body: 'Ohne Konto lassen sich pro Tag {n} Dateien von derselben Adresse senden. Der Zähler wird um 00:00 UTC zurückgesetzt. Mit einem LimeWire-Konto ist das Limit höher.', limit_bytes_body: 'Das Tagesvolumen für Uploads von dieser Adresse ist aufgebraucht ({limit}). Der Zähler wird um 00:00 UTC zurückgesetzt. Mit einem LimeWire-Konto ist das Limit höher.', retry_cta: 'Erneut versuchen', unreadable_body: 'Diese Datei lässt sich auf deinem Gerät nicht mehr lesen – sie wurde vielleicht geändert, verschoben oder wird noch aus der Cloud synchronisiert. Speichere sie auf dem Gerät und wähle sie erneut aus.', ready_title: 'Dein Link ist fertig', ready_opened: 'Er wurde in LimeWire in einem neuen Tab geöffnet. Diese Seite bleibt offen für weitere Dateien.', ready_open_cta: 'Link in LimeWire öffnen', ready_body: 'Dein Link liegt in LimeWire bereit: öffne ihn, um ihn zu kopieren und zu teilen.', done_cta: 'Fertig', limit_nearby: 'Senden an ein Gerät in der Nähe hat kein Limit.', too_large_cta: 'Kostenlos anmelden', too_large_plans: 'Tarife ansehen', hourly_title: 'Zu viele Uploads in dieser Stunde', hourly_body: 'In der letzten Stunde wurden aus deinem Netzwerk zu viele Uploads gestartet. Warte eine Stunde und versuche es dann erneut.', intercepted_body: 'Eine Firewall, ein Proxy oder ein Virenschutz in deinem Netzwerk hat diesen Upload blockiert, bevor er uns erreicht hat. Versuche ein anderes Netzwerk, etwa mobile Daten, oder frag deinen Netzwerkadministrator.' },
  es: { limit_left: 'Hoy aún puedes subir {n} archivos.', upload_first_cta: 'Subir ahora los primeros {n} archivos', too_large_title: '¿Más de 4 GB? Envíalo gratis con una cuenta', too_large_body: 'Sin cuenta puedes enviar hasta 4 GB a la vez. Una cuenta gratuita de LimeWire envía hasta 20 GB por transferencia y mantiene los enlaces 7 días. Inicia sesión y vuelve a elegir el archivo. Los planes de pago admiten hasta 500 GB.', switch_cta: 'Cambiar a LimeWire', redirect: 'Redirigiéndote a LimeWire ...', failed_title: 'No se pudo subir', limit_title: 'Límite diario alcanzado', limit_files_body: 'Sin cuenta se pueden enviar {n} archivos al día desde la misma dirección. El contador se reinicia a las 00:00 UTC. Con una cuenta de LimeWire el límite es mayor.', limit_bytes_body: 'El volumen diario de subida desde esta dirección se ha agotado ({limit}). El contador se reinicia a las 00:00 UTC. Con una cuenta de LimeWire el límite es mayor.', retry_cta: 'Reintentar', unreadable_body: 'No se puede leer este archivo desde tu dispositivo: puede que haya cambiado, se haya movido o aún se esté sincronizando desde la nube. Guárdalo en tu dispositivo y vuelve a seleccionarlo.', ready_title: 'Tu enlace está listo', ready_opened: 'Se abrió en LimeWire en una pestaña nueva. Esta página sigue abierta para enviar más.', ready_open_cta: 'Abrir el enlace en LimeWire', ready_body: 'Tu enlace está listo en LimeWire: ábrelo para copiarlo y compartirlo.', done_cta: 'Listo', limit_nearby: 'Enviar a un dispositivo cercano no tiene límite.', too_large_cta: 'Inicia sesión gratis', too_large_plans: 'Ver planes', hourly_title: 'Demasiadas subidas en esta hora', hourly_body: 'Se han iniciado demasiadas subidas desde tu red en la última hora. Espera una hora y vuelve a intentarlo.', intercepted_body: 'Un cortafuegos, proxy o antivirus de tu red bloqueó esta subida antes de que llegara a nosotros. Prueba con otra red, como los datos móviles, o consulta al administrador de tu red.' },
  fa: { limit_left: 'امروز هنوز می‌توانید {n} فایل بارگذاری کنید.', upload_first_cta: 'اکنون {n} فایل اول را بارگذاری کنید', too_large_title: 'بیشتر از 4 GB؟ آن را با یک حساب کاربری رایگان ارسال کنید', too_large_body: 'بدون حساب کاربری می‌توانید تا 4 GB در هر بار ارسال کنید. یک حساب رایگان LimeWire تا 20 GB در هر انتقال ارسال می‌کند و لینک‌ها را تا ۷ روز نگه می‌دارد. وارد شوید، سپس فایل را دوباره انتخاب کنید. طرح‌های پولی تا 500 GB را پشتیبانی می‌کنند.', switch_cta: 'تغییر به LimeWire', redirect: 'در حال انتقال شما به LimeWire ...', failed_title: 'آپلود ناموفق بود', limit_title: 'به سقف مجاز روزانه رسیدید', limit_files_body: 'بدون حساب کاربری می‌توان تا {n} فایل در روز از یک آدرس ارسال کرد. شمارشگر در ساعت 00:00 UTC بازنشانی می‌شود. یک حساب LimeWire این محدودیت را افزایش می‌دهد.', limit_bytes_body: 'حجم آپلود روزانه از این آدرس تمام شده است ({limit}). شمارشگر در ساعت 00:00 UTC بازنشانی می‌شود. یک حساب LimeWire این محدودیت را افزایش می‌دهد.', retry_cta: 'تلاش مجدد', unreadable_body: 'این فایل دیگر از دستگاه شما قابل خواندن نیست — ممکن است تغییر کرده، جابجا شده یا هنوز در حال همگام‌سازی از فضای ابری باشد. آن را در دستگاه خود ذخیره کرده و دوباره انتخاب کنید.', ready_title: 'لینک شما آماده است', ready_opened: 'در یک برگه جدید در LimeWire باز شد. این صفحه برای ارسال‌های بیشتر باز می‌ماند.', ready_open_cta: 'باز کردن لینک در LimeWire', ready_body: 'لینک شما در LimeWire آماده است: آن را باز کنید تا کپی و به اشتراک بگذارید.', done_cta: 'انجام شد', limit_nearby: 'ارسال به یک دستگاه نزدیک هیچ محدودیتی ندارد.', too_large_cta: 'ورود رایگان', too_large_plans: 'مشاهده طرح‌ها', hourly_title: 'در این ساعت آپلودهای بیش از حد', hourly_body: 'در یک ساعت گذشته آپلودهای بسیار زیادی از شبکه شما آغاز شده است. یک ساعت صبر کنید و دوباره امتحان کنید.', intercepted_body: 'یک فایروال، پروکسی یا آنتی‌ویروس در شبکه شما این آپلود را پیش از رسیدن به ما مسدود کرد. شبکه دیگری مانند اینترنت همراه را امتحان کنید یا از مدیر شبکه بپرسید.' },
  fr: { limit_left: 'Vous pouvez encore envoyer {n} fichiers aujourd’hui.', upload_first_cta: 'Envoyer les {n} premiers fichiers maintenant', too_large_title: 'Plus de 4 Go ? Envoyez-le gratuitement avec un compte', too_large_body: 'Sans compte, vous pouvez envoyer jusqu’à 4 Go à la fois. Un compte LimeWire gratuit envoie jusqu’à 20 Go par transfert et garde les liens 7 jours. Connectez-vous, puis sélectionnez à nouveau le fichier. Les offres payantes acceptent jusqu’à 500 Go.', switch_cta: 'Passer à LimeWire', redirect: 'Redirection vers LimeWire ...', failed_title: 'Échec de l’envoi', limit_title: 'Limite quotidienne atteinte', limit_files_body: 'Sans compte, {n} fichiers par jour peuvent être envoyés depuis la même adresse. Le compteur est remis à zéro à 00:00 UTC. Un compte LimeWire relève cette limite.', limit_bytes_body: 'Le volume d’envoi quotidien depuis cette adresse est épuisé ({limit}). Le compteur est remis à zéro à 00:00 UTC. Un compte LimeWire relève cette limite.', retry_cta: 'Réessayer', unreadable_body: 'Ce fichier ne peut plus être lu depuis votre appareil : il a peut-être été modifié, déplacé ou est encore en cours de synchronisation depuis le cloud. Enregistrez-le sur votre appareil et sélectionnez-le à nouveau.', ready_title: 'Votre lien est prêt', ready_opened: 'Il s’est ouvert dans LimeWire dans un nouvel onglet. Cette page reste ouverte pour envoyer d’autres fichiers.', ready_open_cta: 'Ouvrir le lien dans LimeWire', ready_body: 'Votre lien est prêt dans LimeWire : ouvrez-le pour le copier et le partager.', done_cta: 'Terminé', limit_nearby: 'L’envoi vers un appareil à proximité est illimité.', too_large_cta: 'Se connecter gratuitement', too_large_plans: 'Voir les offres', hourly_title: 'Trop d\'envois cette heure-ci', hourly_body: 'Trop d\'envois ont été lancés depuis votre réseau au cours de la dernière heure. Attendez une heure, puis réessayez.', intercepted_body: 'Un pare-feu, un proxy ou un antivirus de votre réseau a bloqué cet envoi avant qu\'il ne nous parvienne. Essayez un autre réseau, comme les données mobiles, ou demandez à votre administrateur réseau.' },
  id: { limit_left: 'Hari ini Anda masih bisa mengunggah {n} file.', upload_first_cta: 'Unggah {n} file pertama sekarang', too_large_title: 'Lebih dari 4 GB? Kirim gratis dengan akun', too_large_body: 'Tanpa akun Anda bisa mengirim hingga 4 GB sekaligus. Akun LimeWire gratis mengirim hingga 20 GB per pengiriman dan menyimpan tautan 7 hari. Masuk, lalu pilih file itu lagi. Paket berbayar menerima hingga 500 GB.', switch_cta: 'Beralih ke LimeWire', redirect: 'Mengalihkan Anda ke LimeWire ...', failed_title: 'Unggahan gagal', limit_title: 'Batas harian tercapai', limit_files_body: 'Tanpa akun, {n} berkas per hari dapat dikirim dari alamat yang sama. Penghitung direset pukul 00:00 UTC. Akun LimeWire menaikkan batas ini.', limit_bytes_body: 'Volume unggahan harian dari alamat ini sudah habis ({limit}). Penghitung direset pukul 00:00 UTC. Akun LimeWire menaikkan batas ini.', retry_cta: 'Coba lagi', unreadable_body: 'File ini tidak bisa dibaca lagi dari perangkat Anda — mungkin sudah diubah, dipindahkan, atau masih disinkronkan dari cloud. Simpan ke perangkat lalu pilih lagi.', ready_title: 'Tautan Anda siap', ready_opened: 'Tautan terbuka di LimeWire pada tab baru. Halaman ini tetap terbuka untuk mengirim lagi.', ready_open_cta: 'Buka tautan di LimeWire', ready_body: 'Tautan Anda siap di LimeWire: buka untuk menyalin dan membagikannya.', done_cta: 'Selesai', limit_nearby: 'Mengirim ke perangkat terdekat tidak dibatasi.', too_large_cta: 'Masuk gratis', too_large_plans: 'Lihat paket', hourly_title: 'Terlalu banyak unggahan dalam jam ini', hourly_body: 'Terlalu banyak unggahan dimulai dari jaringan Anda dalam satu jam terakhir. Tunggu satu jam, lalu coba lagi.', intercepted_body: 'Firewall, proxy, atau antivirus di jaringan Anda memblokir unggahan ini sebelum sampai ke kami. Coba jaringan lain, seperti data seluler, atau tanyakan kepada administrator jaringan Anda.' },
  it: { limit_left: 'Oggi puoi ancora caricare {n} file.', upload_first_cta: 'Carica ora i primi {n} file', too_large_title: 'Più di 4 GB? Invialo gratis con un account', too_large_body: 'Senza account puoi inviare fino a 4 GB alla volta. Un account LimeWire gratuito invia fino a 20 GB per trasferimento e mantiene i link per 7 giorni. Accedi, poi scegli di nuovo il file. I piani a pagamento accettano fino a 500 GB.', switch_cta: 'Passa a LimeWire', redirect: 'Reindirizzamento a LimeWire ...', failed_title: 'Caricamento non riuscito', limit_title: 'Limite giornaliero raggiunto', limit_files_body: 'Senza account si possono inviare {n} file al giorno dallo stesso indirizzo. Il contatore si azzera alle 00:00 UTC. Con un account LimeWire il limite è più alto.', limit_bytes_body: 'Il volume giornaliero di caricamento da questo indirizzo è esaurito ({limit}). Il contatore si azzera alle 00:00 UTC. Con un account LimeWire il limite è più alto.', retry_cta: 'Riprova', unreadable_body: 'Non è più possibile leggere questo file dal tuo dispositivo: potrebbe essere stato modificato, spostato o essere ancora in sincronizzazione dal cloud. Salvalo sul dispositivo e selezionalo di nuovo.', ready_title: 'Il tuo link è pronto', ready_opened: 'Si è aperto in LimeWire in una nuova scheda. Questa pagina resta aperta per inviare altri file.', ready_open_cta: 'Apri il link in LimeWire', ready_body: 'Il tuo link è pronto in LimeWire: aprilo per copiarlo e condividerlo.', done_cta: 'Fatto', limit_nearby: 'L’invio a un dispositivo vicino non ha limiti.', too_large_cta: 'Accedi gratis', too_large_plans: 'Vedi i piani', hourly_title: 'Troppi caricamenti in quest\'ora', hourly_body: 'Nell\'ultima ora sono stati avviati troppi caricamenti dalla tua rete. Attendi un\'ora, poi riprova.', intercepted_body: 'Un firewall, un proxy o un antivirus della tua rete ha bloccato questo caricamento prima che ci raggiungesse. Prova un\'altra rete, ad esempio i dati mobili, oppure chiedi all\'amministratore di rete.' },
  ja: { limit_left: '今日はあと{n}個のファイルをアップロードできます。', upload_first_cta: '最初の{n}個のファイルを今すぐアップロード', too_large_title: '4 GB超ですか？アカウントで無料送信', too_large_body: 'アカウントなしで一度に送れるのは 4 GB までです。無料の LimeWire アカウントなら 1 回の送信で最大 20 GB、リンクは 7 日間有効です。ログインしてから、もう一度ファイルを選んでください。有料プランは最大 500 GB まで対応します。', switch_cta: 'LimeWire に切り替える', redirect: 'LimeWire に移動しています ...', failed_title: 'アップロードできませんでした', limit_title: '1日の上限に達しました', limit_files_body: 'アカウントなしでは、同じアドレスから1日に {n} 件までアップロードできます。カウンターは 00:00 UTC にリセットされます。LimeWire のアカウントなら上限が上がります。', limit_bytes_body: 'このアドレスからの1日のアップロード容量を使い切りました（{limit}）。カウンターは 00:00 UTC にリセットされます。LimeWire のアカウントなら上限が上がります。', retry_cta: 'もう一度試す', unreadable_body: 'このファイルをデバイスから読み込めなくなりました。変更・移動されたか、クラウドから同期中の可能性があります。デバイスに保存してから、もう一度選択してください。', ready_title: 'リンクの準備ができました', ready_opened: 'LimeWire が新しいタブで開きました。このページは開いたままなので、続けて送れます。', ready_open_cta: 'LimeWire でリンクを開く', ready_body: 'リンクは LimeWire で準備できています。開いてコピー・共有してください。', done_cta: '完了', limit_nearby: '近くのデバイスへの送信には制限がありません。', too_large_cta: '無料でログイン', too_large_plans: 'プランを見る', hourly_title: 'この1時間のアップロードが多すぎます', hourly_body: '過去1時間にお使いのネットワークから開始されたアップロードが多すぎます。1時間待ってから、もう一度お試しください。', intercepted_body: 'お使いのネットワークのファイアウォール、プロキシ、またはウイルス対策ソフトが、このアップロードを当社に届く前にブロックしました。モバイルデータなど別のネットワークを試すか、ネットワーク管理者にお問い合わせください。' },
  ko: { limit_left: '오늘 아직 {n}개 파일을 업로드할 수 있습니다.', upload_first_cta: '처음 {n}개 파일 지금 업로드', too_large_title: '4 GB가 넘나요? 계정을 만들고 무료로 보내세요', too_large_body: '계정 없이 한 번에 최대 4GB까지 보낼 수 있습니다. 무료 LimeWire 계정은 전송당 최대 20GB를 보내고 링크를 7일간 유지합니다. 로그인한 뒤 파일을 다시 선택하세요. 유료 요금제는 최대 500GB까지 받습니다.', switch_cta: 'LimeWire로 전환', redirect: 'LimeWire(으)로 리디렉션 중 ...', failed_title: '업로드하지 못했습니다', limit_title: '일일 한도 도달', limit_files_body: '계정 없이는 같은 주소에서 하루 {n}개까지 보낼 수 있습니다. 카운터는 00:00 UTC에 초기화됩니다. LimeWire 계정을 쓰면 한도가 올라갑니다.', limit_bytes_body: '이 주소의 하루 업로드 용량을 모두 썼습니다({limit}). 카운터는 00:00 UTC에 초기화됩니다. LimeWire 계정을 쓰면 한도가 올라갑니다.', retry_cta: '다시 시도', unreadable_body: 'This file can\'t be read from your device anymore — it may have changed, moved or still be syncing from the cloud. Save it to your device and select it again.', ready_title: '링크가 준비되었습니다', ready_opened: '새 탭의 LimeWire에서 열렸습니다. 더 많은 파일을 보낼 수 있도록 이 페이지는 계속 열려 있습니다.', ready_open_cta: 'LimeWire에서 링크 열기', ready_body: '링크가 LimeWire에 준비되었습니다. 열어서 복사하고 공유하세요.', done_cta: '완료', limit_nearby: '주변 기기로 보내는 데에는 제한이 없습니다.', too_large_cta: '무료로 로그인', too_large_plans: '요금제 보기', hourly_title: '이번 시간에 업로드가 너무 많습니다', hourly_body: '지난 1시간 동안 사용 중인 네트워크에서 너무 많은 업로드가 시작되었습니다. 1시간 후에 다시 시도하세요.', intercepted_body: '네트워크의 방화벽, 프록시 또는 백신 프로그램이 이 업로드가 저희에게 도달하기 전에 차단했습니다. 모바일 데이터 같은 다른 네트워크를 사용해 보거나 네트워크 관리자에게 문의하세요.' },
  pl: { limit_left: 'Dziś możesz jeszcze przesłać plików: {n}.', upload_first_cta: 'Prześlij teraz pierwsze pliki ({n})', too_large_title: 'Powyżej 4 GB? Wyślij za darmo z kontem', too_large_body: 'Bez konta możesz wysłać do 4 GB naraz. Darmowe konto LimeWire pozwala na przesyłanie do 20 GB i przechowuje linki przez 7 dni. Zaloguj się, a następnie wybierz plik ponownie. Płatne plany obsługują do 500 GB.', switch_cta: 'Przejdź do LimeWire', redirect: 'Przekierowywanie do LimeWire ...', failed_title: 'Błąd przesyłania', limit_title: 'Osiągnięto dzienny limit', limit_files_body: 'Z jednego adresu można wysłać do {n} plików dziennie bez konta. Licznik resetuje się o 00:00 UTC. Konto LimeWire zwiększa ten limit.', limit_bytes_body: 'Dzienny limit przesyłania z tego adresu został wyczerpany ({limit}). Licznik resetuje się o 00:00 UTC. Konto LimeWire zwiększa ten limit.', retry_cta: 'Spróbuj ponownie', unreadable_body: 'Nie można już odczytać tego pliku z Twojego urządzenia — mógł zostać zmieniony, przeniesiony lub wciąż synchronizuje się z chmurą. Zapisz go na urządzeniu i wybierz ponownie.', ready_title: 'Twój link jest gotowy', ready_opened: 'Otwarto w LimeWire w nowej karcie. Ta strona pozostaje otwarta, aby wysłać więcej.', ready_open_cta: 'Otwórz link w LimeWire', ready_body: 'Twój link jest gotowy na LimeWire: otwórz go, aby skopiować i udostępnić.', done_cta: 'Gotowe', limit_nearby: 'Wysyłanie do urządzenia w pobliżu nie ma limitu.', too_large_cta: 'Zaloguj się za darmo', too_large_plans: 'Zobacz plany', hourly_title: 'Za dużo przesyłań w tej godzinie', hourly_body: 'W ciągu ostatniej godziny z Twojej sieci rozpoczęto zbyt wiele przesyłań. Odczekaj godzinę i spróbuj ponownie.', intercepted_body: 'Zapora, serwer proxy lub antywirus w Twojej sieci zablokował to przesyłanie, zanim do nas dotarło. Spróbuj innej sieci, np. danych komórkowych, albo zapytaj administratora sieci.' },
  pt: { limit_left: 'Hoje você ainda pode enviar {n} arquivos.', upload_first_cta: 'Enviar agora os primeiros {n} arquivos', too_large_title: 'Mais de 4 GB? Envie grátis com uma conta', too_large_body: 'Sem conta você pode enviar até 4 GB por vez. Uma conta LimeWire gratuita envia até 20 GB por transferência e mantém os links por 7 dias. Entre e depois escolha o arquivo novamente. Os planos pagos aceitam até 500 GB.', switch_cta: 'Mudar para o LimeWire', redirect: 'Redirecionando você para o LimeWire ...', failed_title: 'Falha no envio', limit_title: 'Limite diário atingido', limit_files_body: 'Sem conta é possível enviar {n} arquivos por dia a partir do mesmo endereço. O contador zera às 00:00 UTC. Com uma conta LimeWire o limite é maior.', limit_bytes_body: 'O volume diário de envio deste endereço acabou ({limit}). O contador zera às 00:00 UTC. Com uma conta LimeWire o limite é maior.', retry_cta: 'Tentar de novo', unreadable_body: 'Não é mais possível ler este arquivo do seu dispositivo — ele pode ter sido alterado, movido ou ainda estar sincronizando com a nuvem. Salve-o no dispositivo e selecione-o novamente.', ready_title: 'Seu link está pronto', ready_opened: 'Ele abriu no LimeWire em uma nova aba. Esta página continua aberta para enviar mais.', ready_open_cta: 'Abrir o link no LimeWire', ready_body: 'Seu link está pronto no LimeWire: abra-o para copiar e compartilhar.', done_cta: 'Concluído', limit_nearby: 'Enviar para um dispositivo próximo não tem limite.', too_large_cta: 'Entrar grátis', too_large_plans: 'Ver planos', hourly_title: 'Envios demais nesta hora', hourly_body: 'Foram iniciados envios demais a partir da sua rede na última hora. Aguarde uma hora e tente novamente.', intercepted_body: 'Um firewall, proxy ou antivírus na sua rede bloqueou este envio antes que ele chegasse até nós. Tente outra rede, como os dados móveis, ou fale com o administrador da rede.' },
  ru: { limit_left: '\u0421\u0435\u0433\u043e\u0434\u043d\u044f \u0435\u0449\u0451 \u043c\u043e\u0436\u043d\u043e \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044c \u0444\u0430\u0439\u043b\u043e\u0432: {n}.', upload_first_cta: '\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044c \u043f\u0435\u0440\u0432\u044b\u0435 \u0444\u0430\u0439\u043b\u044b \u0441\u0435\u0439\u0447\u0430\u0441 ({n})', too_large_title: '\u0411\u043e\u043b\u044c\u0448\u0435 4 \u0413\u0411? \u041e\u0442\u043f\u0440\u0430\u0432\u044c\u0442\u0435 \u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u043e \u0441 \u0430\u043a\u043a\u0430\u0443\u043d\u0442\u043e\u043c', too_large_body: '\u0411\u0435\u0437 \u0430\u043a\u043a\u0430\u0443\u043d\u0442\u0430 \u0437\u0430 \u0440\u0430\u0437 \u043c\u043e\u0436\u043d\u043e \u043e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c \u0434\u043e 4 \u0413\u0411. \u0411\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u044b\u0439 \u0430\u043a\u043a\u0430\u0443\u043d\u0442 LimeWire \u043e\u0442\u043f\u0440\u0430\u0432\u043b\u044f\u0435\u0442 \u0434\u043e 20 \u0413\u0411 \u0437\u0430 \u043f\u0435\u0440\u0435\u0434\u0430\u0447\u0443 \u0438 \u0445\u0440\u0430\u043d\u0438\u0442 \u0441\u0441\u044b\u043b\u043a\u0438 7 \u0434\u043d\u0435\u0439. \u0412\u043e\u0439\u0434\u0438\u0442\u0435 \u0438 \u0432\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u0444\u0430\u0439\u043b \u0435\u0449\u0451 \u0440\u0430\u0437. \u041f\u043b\u0430\u0442\u043d\u044b\u0435 \u0442\u0430\u0440\u0438\u0444\u044b \u043f\u0440\u0438\u043d\u0438\u043c\u0430\u044e\u0442 \u0434\u043e 500 \u0413\u0411.', switch_cta: '\u041f\u0435\u0440\u0435\u0439\u0442\u0438 \u043d\u0430 LimeWire', redirect: '\u041f\u0435\u0440\u0435\u043d\u0430\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u0438\u0435 \u043d\u0430 LimeWire ...', failed_title: '\u041e\u0448\u0438\u0431\u043a\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043a\u0438', limit_title: '\u0414\u043e\u0441\u0442\u0438\u0433\u043d\u0443\u0442 \u0434\u043d\u0435\u0432\u043d\u043e\u0439 \u043b\u0438\u043c\u0438\u0442', limit_files_body: '\u0411\u0435\u0437 \u0430\u043a\u043a\u0430\u0443\u043d\u0442\u0430 \u0441 \u043e\u0434\u043d\u043e\u0433\u043e \u0430\u0434\u0440\u0435\u0441\u0430 \u043c\u043e\u0436\u043d\u043e \u043e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c \u0434\u043e {n} \u0444\u0430\u0439\u043b\u043e\u0432 \u0432 \u0434\u0435\u043d\u044c. \u0421\u0447\u0435\u0442\u0447\u0438\u043a \u0441\u0431\u0440\u0430\u0441\u044b\u0432\u0430\u0435\u0442\u0441\u044f \u0432 00:00 UTC. \u0410\u043a\u043a\u0430\u0443\u043d\u0442 LimeWire \u0443\u0432\u0435\u043b\u0438\u0447\u0438\u0432\u0430\u0435\u0442 \u043b\u0438\u043c\u0438\u0442.', limit_bytes_body: '\u0414\u043d\u0435\u0432\u043d\u043e\u0439 \u043b\u0438\u043c\u0438\u0442 \u043e\u0431\u044a\u0435\u043c\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043a\u0438 \u0441 \u044d\u0442\u043e\u0433\u043e \u0430\u0434\u0440\u0435\u0441\u0430 \u0438\u0441\u0447\u0435\u0440\u043f\u0430\u043d ({limit}). \u0421\u0447\u0435\u0442\u0447\u0438\u043a \u0441\u0431\u0440\u0430\u0441\u044b\u0432\u0430\u0435\u0442\u0441\u044f \u0432 00:00 UTC. \u0410\u043a\u043a\u0430\u0443\u043d\u0442 LimeWire \u0443\u0432\u0435\u043b\u0438\u0447\u0438\u0432\u0430\u0435\u0442 \u043b\u0438\u043c\u0438\u0442.', retry_cta: '\u041f\u043e\u0432\u0442\u043e\u0440\u0438\u0442\u044c \u043f\u043e\u043f\u044b\u0442\u043a\u0443', unreadable_body: '\u042d\u0442\u043e\u0442 \u0444\u0430\u0439\u043b \u0431\u043e\u043b\u044c\u0448\u0435 \u043d\u0435 \u043c\u043e\u0436\u0435\u0442 \u0431\u044b\u0442\u044c \u043f\u0440\u043e\u0447\u0438\u0442\u0430\u043d \u0441 \u0432\u0430\u0448\u0435\u0433\u043e \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u0430 \u2014 \u0432\u043e\u0437\u043c\u043e\u0436\u043d\u043e, \u043e\u043d \u0431\u044b\u043b \u0438\u0437\u043c\u0435\u043d\u0435\u043d, \u043f\u0435\u0440\u0435\u043c\u0435\u0449\u0435\u043d \u0438\u043b\u0438 \u0432\u0441\u0435 \u0435\u0449\u0435 \u0441\u0438\u043d\u0445\u0440\u043e\u043d\u0438\u0437\u0438\u0440\u0443\u0435\u0442\u0441\u044f \u0441 \u043e\u0431\u043b\u0430\u043a\u043e\u043c. \u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u0435 \u0435\u0433\u043e \u043d\u0430 \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u043e \u0438 \u0432\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u043d\u043e\u0432\u0430.', ready_title: '\u0412\u0430\u0448\u0430 \u0441\u0441\u044b\u043b\u043a\u0430 \u0433\u043e\u0442\u043e\u0432\u0430', ready_opened: '\u041e\u0442\u043a\u0440\u044b\u0442\u043e \u043d\u0430 LimeWire \u0432 \u043d\u043e\u0432\u043e\u0439 \u0432\u043a\u043b\u0430\u0434\u043a\u0435. \u042d\u0442\u0430 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0430 \u043e\u0441\u0442\u0430\u0435\u0442\u0441\u044f \u043e\u0442\u043a\u0440\u044b\u0442\u043e\u0439 \u0434\u043b\u044f \u043e\u0442\u043f\u0440\u0430\u0432\u043a\u0438 \u043d\u043e\u0432\u044b\u0445 \u0444\u0430\u0439\u043b\u043e\u0432.', ready_open_cta: '\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0441\u0441\u044b\u043b\u043a\u0443 \u043d\u0430 LimeWire', ready_body: '\u0412\u0430\u0448\u0430 \u0441\u0441\u044b\u043b\u043a\u0430 \u0433\u043e\u0442\u043e\u0432\u0430 \u043d\u0430 LimeWire: \u043e\u0442\u043a\u0440\u043e\u0439\u0442\u0435 \u0435\u0435, \u0447\u0442\u043e\u0431\u044b \u0441\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u0438 \u043f\u043e\u0434\u0435\u043b\u0438\u0442\u044c\u0441\u044f.', done_cta: '\u0413\u043e\u0442\u043e\u0432\u043e', limit_nearby: '\u041e\u0442\u043f\u0440\u0430\u0432\u043a\u0430 \u043d\u0430 \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u043e \u043f\u043e\u0431\u043b\u0438\u0437\u043e\u0441\u0442\u0438 \u043d\u0435 \u0438\u043c\u0435\u0435\u0442 \u043e\u0433\u0440\u0430\u043d\u0438\u0447\u0435\u043d\u0438\u0439.', too_large_cta: '\u0412\u043e\u0439\u0442\u0438 \u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u043e', too_large_plans: '\u0422\u0430\u0440\u0438\u0444\u044b', hourly_title: '\u0421\u043b\u0438\u0448\u043a\u043e\u043c \u043c\u043d\u043e\u0433\u043e \u0437\u0430\u0433\u0440\u0443\u0437\u043e\u043a \u0437\u0430 \u044d\u0442\u043e\u0442 \u0447\u0430\u0441', hourly_body: '\u0417\u0430 \u043f\u043e\u0441\u043b\u0435\u0434\u043d\u0438\u0439 \u0447\u0430\u0441 \u0438\u0437 \u0432\u0430\u0448\u0435\u0439 \u0441\u0435\u0442\u0438 \u043d\u0430\u0447\u0430\u0442\u043e \u0441\u043b\u0438\u0448\u043a\u043e\u043c \u043c\u043d\u043e\u0433\u043e \u0437\u0430\u0433\u0440\u0443\u0437\u043e\u043a. \u041f\u043e\u0434\u043e\u0436\u0434\u0438\u0442\u0435 \u0447\u0430\u0441 \u0438 \u043f\u043e\u043f\u0440\u043e\u0431\u0443\u0439\u0442\u0435 \u0441\u043d\u043e\u0432\u0430.', intercepted_body: '\u0411\u0440\u0430\u043d\u0434\u043c\u0430\u0443\u044d\u0440, \u043f\u0440\u043e\u043a\u0441\u0438 \u0438\u043b\u0438 \u0430\u043d\u0442\u0438\u0432\u0438\u0440\u0443\u0441 \u0432 \u0432\u0430\u0448\u0435\u0439 \u0441\u0435\u0442\u0438 \u0437\u0430\u0431\u043b\u043e\u043a\u0438\u0440\u043e\u0432\u0430\u043b \u044d\u0442\u0443 \u0437\u0430\u0433\u0440\u0443\u0437\u043a\u0443, \u043f\u0440\u0435\u0436\u0434\u0435 \u0447\u0435\u043c \u043e\u043d\u0430 \u0434\u043e\u0448\u043b\u0430 \u0434\u043e \u043d\u0430\u0441. \u041f\u043e\u043f\u0440\u043e\u0431\u0443\u0439\u0442\u0435 \u0434\u0440\u0443\u0433\u0443\u044e \u0441\u0435\u0442\u044c, \u043d\u0430\u043f\u0440\u0438\u043c\u0435\u0440 \u043c\u043e\u0431\u0438\u043b\u044c\u043d\u044b\u0439 \u0438\u043d\u0442\u0435\u0440\u043d\u0435\u0442, \u0438\u043b\u0438 \u043e\u0431\u0440\u0430\u0442\u0438\u0442\u0435\u0441\u044c \u043a \u0430\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0442\u043e\u0440\u0443 \u0441\u0435\u0442\u0438.' },
  th: { limit_left: 'วันนี้คุณยังอัปโหลดได้อีก {n} ไฟล์', upload_first_cta: 'อัปโหลด {n} ไฟล์แรกตอนนี้', too_large_title: 'เกิน 4 GB? ส่งฟรีด้วยบัญชี', too_large_body: 'หากไม่มีบัญชี ส่งได้ครั้งละไม่เกิน 4 GB บัญชี LimeWire ฟรีส่งได้สูงสุด 20 GB ต่อครั้งและเก็บลิงก์ไว้ 7 วัน เข้าสู่ระบบแล้วเลือกไฟล์อีกครั้ง แพ็กเกจแบบชำระเงินรับได้สูงสุด 500 GB', switch_cta: 'เปลี่ยนไปใช้ LimeWire', redirect: 'กำลังพาคุณไปยัง LimeWire ...', failed_title: 'อัปโหลดไม่สำเร็จ', limit_title: 'ถึงขีดจำกัดรายวันแล้ว', limit_files_body: 'หากไม่มีบัญชี จะส่งได้ {n} ไฟล์ต่อวันจากที่อยู่เดียวกัน ตัวนับจะรีเซ็ตเวลา 00:00 UTC บัญชี LimeWire จะเพิ่มขีดจำกัดนี้', limit_bytes_body: 'ปริมาณอัปโหลดรายวันจากที่อยู่นี้ถูกใช้หมดแล้ว ({limit}) ตัวนับจะรีเซ็ตเวลา 00:00 UTC บัญชี LimeWire จะเพิ่มขีดจำกัดนี้', retry_cta: 'ลองอีกครั้ง', unreadable_body: 'ไม่สามารถอ่านไฟล์นี้จากอุปกรณ์ของคุณได้อีก — ไฟล์อาจถูกแก้ไข ย้าย หรือยังซิงก์จากคลาวด์อยู่ บันทึกไฟล์ลงอุปกรณ์แล้วเลือกใหม่อีกครั้ง', ready_title: 'ลิงก์ของคุณพร้อมแล้ว', ready_opened: 'เปิดใน LimeWire ในแท็บใหม่แล้ว หน้านี้ยังเปิดอยู่เพื่อส่งไฟล์เพิ่ม', ready_open_cta: 'เปิดลิงก์ใน LimeWire', ready_body: 'ลิงก์ของคุณพร้อมใน LimeWire แล้ว เปิดเพื่อคัดลอกและแชร์', done_cta: 'เสร็จสิ้น', limit_nearby: 'ส่งไปยังอุปกรณ์ใกล้เคียงได้ไม่จำกัด', too_large_cta: 'เข้าสู่ระบบฟรี', too_large_plans: 'ดูแพ็กเกจ', hourly_title: 'อัปโหลดมากเกินไปในชั่วโมงนี้', hourly_body: 'มีการเริ่มอัปโหลดจากเครือข่ายของคุณมากเกินไปในหนึ่งชั่วโมงที่ผ่านมา โปรดรอหนึ่งชั่วโมงแล้วลองอีกครั้ง', intercepted_body: 'ไฟร์วอลล์ พร็อกซี หรือโปรแกรมป้องกันไวรัสในเครือข่ายของคุณบล็อกการอัปโหลดนี้ก่อนที่จะมาถึงเรา ลองใช้เครือข่ายอื่น เช่น อินเทอร์เน็ตมือถือ หรือสอบถามผู้ดูแลเครือข่ายของคุณ' },
  tr: { limit_left: 'Bugün hâlâ {n} dosya yükleyebilirsiniz.', upload_first_cta: 'İlk {n} dosyayı şimdi yükle', too_large_title: '4 GB\'tan büyük mü? Hesapla ücretsiz gönderin', too_large_body: 'Hesap olmadan tek seferde en fazla 4 GB gönderebilirsiniz. Ücretsiz LimeWire hesabı aktarım başına 20 GB\'a kadar gönderir ve bağlantıları 7 gün tutar. Giriş yapın, ardından dosyayı yeniden seçin. Ücretli planlar 500 GB\'a kadar kabul eder.', switch_cta: 'LimeWire’a geç', redirect: 'LimeWire’a yönlendiriliyorsunuz ...', failed_title: 'Yükleme başarısız', limit_title: 'Günlük sınıra ulaşıldı', limit_files_body: 'Hesap olmadan aynı adresten günde {n} dosya gönderilebilir. Sayaç 00:00 UTC’de sıfırlanır. LimeWire hesabıyla sınır daha yüksektir.', limit_bytes_body: 'Bu adresten günlük yükleme hacmi tükendi ({limit}). Sayaç 00:00 UTC’de sıfırlanır. LimeWire hesabıyla sınır daha yüksektir.', retry_cta: 'Yeniden dene', unreadable_body: 'Bu dosya artık cihazınızdan okunamıyor — değiştirilmiş, taşınmış ya da hâlâ buluttan eşitleniyor olabilir. Dosyayı cihazınıza kaydedip yeniden seçin.', ready_title: 'Bağlantınız hazır', ready_opened: 'LimeWire yeni bir sekmede açıldı. Bu sayfa daha fazlasını göndermeniz için açık kalıyor.', ready_open_cta: 'Bağlantıyı LimeWire’da aç', ready_body: 'Bağlantınız LimeWire’da hazır: kopyalayıp paylaşmak için açın.', done_cta: 'Tamam', limit_nearby: 'Yakındaki bir cihaza göndermenin sınırı yok.', too_large_cta: 'Ücretsiz giriş yapın', too_large_plans: 'Planları görün', hourly_title: 'Bu saat içinde çok fazla yükleme', hourly_body: 'Son bir saatte ağınızdan çok fazla yükleme başlatıldı. Bir saat bekleyip yeniden deneyin.', intercepted_body: 'Ağınızdaki bir güvenlik duvarı, proxy veya antivirüs bu yüklemeyi bize ulaşmadan engelledi. Mobil veri gibi başka bir ağ deneyin ya da ağ yöneticinize danışın.' },
  uk: { limit_left: '\u0421\u044c\u043e\u0433\u043e\u0434\u043d\u0456 \u0449\u0435 \u043c\u043e\u0436\u043d\u0430 \u0437\u0430\u0432\u0430\u043d\u0442\u0430\u0436\u0438\u0442\u0438 \u0444\u0430\u0439\u043b\u0456\u0432: {n}.', upload_first_cta: '\u0417\u0430\u0432\u0430\u043d\u0442\u0430\u0436\u0438\u0442\u0438 \u043f\u0435\u0440\u0448\u0456 \u0444\u0430\u0439\u043b\u0438 \u0437\u0430\u0440\u0430\u0437 ({n})', too_large_title: '\u0411\u0456\u043b\u044c\u0448\u0435 4 \u0413\u0411? \u041d\u0430\u0434\u0456\u0448\u043b\u0456\u0442\u044c \u0431\u0435\u0437\u043a\u043e\u0448\u0442\u043e\u0432\u043d\u043e \u0437 \u0430\u043a\u0430\u0443\u043d\u0442\u043e\u043c', too_large_body: '\u0411\u0435\u0437 \u0430\u043a\u0430\u0443\u043d\u0442\u0430 \u0437\u0430 \u0440\u0430\u0437 \u043c\u043e\u0436\u043d\u0430 \u043d\u0430\u0434\u0456\u0441\u043b\u0430\u0442\u0438 \u0434\u043e 4 \u0413\u0411. \u0411\u0435\u0437\u043a\u043e\u0448\u0442\u043e\u0432\u043d\u0438\u0439 \u0430\u043a\u0430\u0443\u043d\u0442 LimeWire \u043d\u0430\u0434\u0441\u0438\u043b\u0430\u0454 \u0434\u043e 20 \u0413\u0411 \u0437\u0430 \u043f\u0435\u0440\u0435\u0434\u0430\u0447\u0443 \u0456 \u0437\u0431\u0435\u0440\u0456\u0433\u0430\u0454 \u043f\u043e\u0441\u0438\u043b\u0430\u043d\u043d\u044f 7 \u0434\u043d\u0456\u0432. \u0423\u0432\u0456\u0439\u0434\u0456\u0442\u044c \u0456 \u0432\u0438\u0431\u0435\u0440\u0456\u0442\u044c \u0444\u0430\u0439\u043b \u0449\u0435 \u0440\u0430\u0437. \u041f\u043b\u0430\u0442\u043d\u0456 \u0442\u0430\u0440\u0438\u0444\u0438 \u043f\u0440\u0438\u0439\u043c\u0430\u044e\u0442\u044c \u0434\u043e 500 \u0413\u0411.', switch_cta: '\u041f\u0435\u0440\u0435\u0439\u0442\u0438 \u043d\u0430 LimeWire', redirect: '\u041f\u0435\u0440\u0435\u043d\u0430\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u043d\u044f \u043d\u0430 LimeWire ...', failed_title: '\u041f\u043e\u043c\u0438\u043b\u043a\u0430 \u0437\u0430\u0432\u0430\u043d\u0442\u0430\u0436\u0435\u043d\u043d\u044f', limit_title: '\u0414\u043e\u0441\u044f\u0433\u043d\u0443\u0442\u043e \u0434\u0435\u043d\u043d\u043e\u0433\u043e \u043b\u0456\u043c\u0456\u0442\u0443', limit_files_body: '\u0411\u0435\u0437 \u0430\u043a\u0430\u0443\u043d\u0442\u0430 \u0437 \u043e\u0434\u043d\u0456\u0454\u0457 \u0430\u0434\u0440\u0435\u0441\u0438 \u043c\u043e\u0436\u043d\u0430 \u043d\u0430\u0434\u0456\u0441\u043b\u0430\u0442\u0438 \u0434\u043e {n} \u0444\u0430\u0439\u043b\u0456\u0432 \u043d\u0430 \u0434\u0435\u043d\u044c. \u041b\u0456\u0447\u0438\u043b\u044c\u043d\u0438\u043a \u0441\u043a\u0438\u0434\u0430\u0454\u0442\u044c\u0441\u044f \u043e 00:00 UTC. \u0410\u043a\u0430\u0443\u043d\u0442 LimeWire \u0437\u0431\u0456\u043b\u044c\u0448\u0443\u0454 \u043b\u0456\u043c\u0456\u0442.', limit_bytes_body: '\u0414\u0435\u043d\u043d\u0438\u0439 \u043e\u0431\u0441\u044f\u0433 \u0437\u0430\u0432\u0430\u043d\u0442\u0430\u0436\u0435\u043d\u044c \u0437 \u0446\u0456\u0454\u0457 \u0430\u0434\u0440\u0435\u0441\u0438 \u0432\u0438\u0447\u0435\u0440\u043f\u0430\u043d\u043e ({limit}). \u041b\u0456\u0447\u0438\u043b\u044c\u043d\u0438\u043a \u0441\u043a\u0438\u0434\u0430\u0454\u0442\u044c\u0441\u044f \u043e 00:00 UTC. \u0410\u043a\u0430\u0443\u043d\u0442 LimeWire \u0437\u0431\u0456\u043b\u044c\u0448\u0443\u0454 \u043b\u0456\u043c\u0456\u0442.', retry_cta: '\u0421\u043f\u0440\u043e\u0431\u0443\u0432\u0430\u0442\u0438 \u0449\u0435 \u0440\u0430\u0437', unreadable_body: '\u0426\u0435\u0439 \u0444\u0430\u0439\u043b \u0431\u0456\u043b\u044c\u0448\u0435 \u043d\u0435\u043c\u043e\u0436\u043b\u0438\u0432\u043e \u043f\u0440\u043e\u0447\u0438\u0442\u0430\u0442\u0438 \u0437 \u0432\u0430\u0448\u043e\u0433\u043e \u043f\u0440\u0438\u0441\u0442\u0440\u043e\u044e \u2014 \u043c\u043e\u0436\u043b\u0438\u0432\u043e, \u0439\u043e\u0433\u043e \u0431\u0443\u043b\u043e \u0437\u043c\u0456\u043d\u0435\u043d\u043e, \u043f\u0435\u0440\u0435\u043c\u0456\u0449\u0435\u043d\u043e \u0430\u0431\u043e \u0432\u0456\u043d \u0443\u0441\u0435 \u0449\u0435 \u0441\u0438\u043d\u0445\u0440\u043e\u043d\u0456\u0437\u0443\u0454\u0442\u044c\u0441\u044f \u0437 \u0445\u043c\u0430\u0440\u043e\u044e. \u0417\u0431\u0435\u0440\u0435\u0436\u0456\u0442\u044c \u0439\u043e\u0433\u043e \u043d\u0430 \u043f\u0440\u0438\u0441\u0442\u0440\u0456\u0439 \u0456 \u0432\u0438\u0431\u0435\u0440\u0456\u0442\u044c \u0437\u043d\u043e\u0432\u0443.', ready_title: '\u0412\u0430\u0448\u0435 \u043f\u043e\u0441\u0438\u043b\u0430\u043d\u043d\u044f \u0433\u043e\u0442\u043e\u0432\u0435', ready_opened: '\u0412\u0456\u0434\u043a\u0440\u0438\u0442\u043e \u043d\u0430 LimeWire \u0443 \u043d\u043e\u0432\u0456\u0439 \u0432\u043a\u043b\u0430\u0434\u0446\u0456. \u0426\u044f \u0441\u0442\u043e\u0440\u0456\u043d\u043a\u0430 \u0437\u0430\u043b\u0438\u0448\u0430\u0454\u0442\u044c\u0441\u044f \u0432\u0456\u0434\u043a\u0440\u0438\u0442\u043e\u044e \u0434\u043b\u044f \u043d\u0430\u0434\u0441\u0438\u043b\u0430\u043d\u043d\u044f \u0456\u043d\u0448\u0438\u0445 \u0444\u0430\u0439\u043b\u0456\u0432.', ready_open_cta: '\u0412\u0456\u0434\u043a\u0440\u0438\u0442\u0438 \u043f\u043e\u0441\u0438\u043b\u0430\u043d\u043d\u044f \u043d\u0430 LimeWire', ready_body: '\u0412\u0430\u0448\u0435 \u043f\u043e\u0441\u0438\u043b\u0430\u043d\u043d\u044f \u0433\u043e\u0442\u043e\u0432\u0435 \u043d\u0430 LimeWire: \u0432\u0456\u0434\u043a\u0440\u0438\u0439\u0442\u0435 \u0439\u043e\u0433\u043e, \u0449\u043e\u0431 \u0441\u043a\u043e\u043f\u0456\u044e\u0432\u0430\u0442\u0438 \u0442\u0430 \u043f\u043e\u0434\u0456\u043b\u0438\u0442\u0438\u0441\u044f \u043d\u0438\u043c.', done_cta: '\u0413\u043e\u0442\u043e\u0432\u043e', limit_nearby: '\u041d\u0430\u0434\u0441\u0438\u043b\u0430\u043d\u043d\u044f \u043d\u0430 \u043f\u0440\u0438\u0441\u0442\u0440\u0456\u0439 \u043f\u043e\u0431\u043b\u0438\u0437\u0443 \u043d\u0435 \u043c\u0430\u0454 \u043e\u0431\u043c\u0435\u0436\u0435\u043d\u044c.', too_large_cta: '\u0423\u0432\u0456\u0439\u0442\u0438 \u0431\u0435\u0437\u043a\u043e\u0448\u0442\u043e\u0432\u043d\u043e', too_large_plans: '\u0422\u0430\u0440\u0438\u0444\u0438', hourly_title: '\u0417\u0430\u0431\u0430\u0433\u0430\u0442\u043e \u0437\u0430\u0432\u0430\u043d\u0442\u0430\u0436\u0435\u043d\u044c \u0437\u0430 \u0446\u044e \u0433\u043e\u0434\u0438\u043d\u0443', hourly_body: '\u0417\u0430 \u043e\u0441\u0442\u0430\u043d\u043d\u044e \u0433\u043e\u0434\u0438\u043d\u0443 \u0437 \u0432\u0430\u0448\u043e\u0457 \u043c\u0435\u0440\u0435\u0436\u0456 \u043f\u043e\u0447\u0430\u0442\u043e \u0437\u0430\u0431\u0430\u0433\u0430\u0442\u043e \u0437\u0430\u0432\u0430\u043d\u0442\u0430\u0436\u0435\u043d\u044c. \u0417\u0430\u0447\u0435\u043a\u0430\u0439\u0442\u0435 \u0433\u043e\u0434\u0438\u043d\u0443 \u0439 \u0441\u043f\u0440\u043e\u0431\u0443\u0439\u0442\u0435 \u0437\u043d\u043e\u0432\u0443.', intercepted_body: '\u0411\u0440\u0430\u043d\u0434\u043c\u0430\u0443\u0435\u0440, \u043f\u0440\u043e\u043a\u0441\u0456 \u0430\u0431\u043e \u0430\u043d\u0442\u0438\u0432\u0456\u0440\u0443\u0441 \u0443 \u0432\u0430\u0448\u0456\u0439 \u043c\u0435\u0440\u0435\u0436\u0456 \u0437\u0430\u0431\u043b\u043e\u043a\u0443\u0432\u0430\u0432 \u0446\u0435 \u0437\u0430\u0432\u0430\u043d\u0442\u0430\u0436\u0435\u043d\u043d\u044f, \u043f\u0435\u0440\u0448 \u043d\u0456\u0436 \u0432\u043e\u043d\u043e \u0434\u0456\u0439\u0448\u043b\u043e \u0434\u043e \u043d\u0430\u0441. \u0421\u043f\u0440\u043e\u0431\u0443\u0439\u0442\u0435 \u0456\u043d\u0448\u0443 \u043c\u0435\u0440\u0435\u0436\u0443, \u043d\u0430\u043f\u0440\u0438\u043a\u043b\u0430\u0434 \u043c\u043e\u0431\u0456\u043b\u044c\u043d\u0438\u0439 \u0456\u043d\u0442\u0435\u0440\u043d\u0435\u0442, \u0430\u0431\u043e \u0437\u0432\u0435\u0440\u043d\u0456\u0442\u044c\u0441\u044f \u0434\u043e \u0430\u0434\u043c\u0456\u043d\u0456\u0441\u0442\u0440\u0430\u0442\u043e\u0440\u0430 \u043c\u0435\u0440\u0435\u0436\u0456.' },
  vi: { limit_left: 'Hôm nay bạn vẫn có thể tải lên {n} tệp.', upload_first_cta: 'Tải lên {n} tệp đầu tiên ngay', too_large_title: 'Trên 4 GB? Gửi miễn phí bằng tài khoản', too_large_body: 'Không có tài khoản, bạn gửi được tối đa 4 GB mỗi lần. Tài khoản LimeWire miễn phí gửi tối đa 20 GB mỗi lượt và giữ liên kết 7 ngày. Hãy đăng nhập rồi chọn lại tệp. Các gói trả phí nhận tối đa 500 GB.', switch_cta: 'Chuyển sang LimeWire', redirect: 'Đang chuyển bạn tới LimeWire ...', failed_title: 'Tải lên thất bại', limit_title: 'Đã đạt giới hạn trong ngày', limit_files_body: 'Không có tài khoản thì mỗi ngày gửi được {n} tệp từ cùng một địa chỉ. Bộ đếm đặt lại lúc 00:00 UTC. Tài khoản LimeWire nâng giới hạn này lên.', limit_bytes_body: 'Dung lượng tải lên trong ngày từ địa chỉ này đã hết ({limit}). Bộ đếm đặt lại lúc 00:00 UTC. Tài khoản LimeWire nâng giới hạn này lên.', retry_cta: 'Thử lại', unreadable_body: 'Không thể đọc tệp này từ thiết bị của bạn nữa — có thể tệp đã bị thay đổi, di chuyển hoặc vẫn đang đồng bộ từ đám mây. Hãy lưu tệp vào thiết bị rồi chọn lại.', ready_title: 'Liên kết đã sẵn sàng', ready_opened: 'Đã mở trong LimeWire ở thẻ mới. Trang này vẫn mở để bạn gửi thêm.', ready_open_cta: 'Mở liên kết trong LimeWire', ready_body: 'Liên kết đã sẵn sàng trong LimeWire: mở để sao chép và chia sẻ.', done_cta: 'Xong', limit_nearby: 'Gửi tới thiết bị ở gần không giới hạn.', too_large_cta: 'Đăng nhập miễn phí', too_large_plans: 'Xem các gói', hourly_title: 'Quá nhiều lượt tải lên trong giờ này', hourly_body: 'Mạng của bạn đã bắt đầu quá nhiều lượt tải lên trong một giờ qua. Hãy đợi một giờ rồi thử lại.', intercepted_body: 'Tường lửa, proxy hoặc phần mềm diệt virus trong mạng của bạn đã chặn lượt tải lên này trước khi đến với chúng tôi. Hãy thử mạng khác, chẳng hạn dữ liệu di động, hoặc hỏi quản trị viên mạng.' },
  zh: { limit_left: '今天还可以上传 {n} 个文件。', upload_first_cta: '立即上传前 {n} 个文件', too_large_title: '超过 4 GB？用账户免费发送', too_large_body: '无需账户每次最多可发送 4 GB。免费 LimeWire 账户每次传输最多 20 GB，链接保留 7 天。请登录，然后重新选择文件。付费套餐最多支持 500 GB。', switch_cta: '切换到 LimeWire', redirect: '正在将您转到 LimeWire ...', failed_title: '上传失败', limit_title: '已达每日上限', limit_files_body: '未登录时，同一地址每天可发送 {n} 个文件。计数在 00:00 UTC 重置。使用 LimeWire 账号上限更高。', limit_bytes_body: '该地址今天的上传容量已用完（{limit}）。计数在 00:00 UTC 重置。使用 LimeWire 账号上限更高。', retry_cta: '重试', unreadable_body: '无法再从你的设备读取此文件——它可能已被修改、移动，或仍在从云端同步。请先将其保存到设备上，然后重新选择。', ready_title: '链接已就绪', ready_opened: '已在新标签页的 LimeWire 中打开。此页面保持打开，可继续发送。', ready_open_cta: '在 LimeWire 中打开链接', ready_body: '链接已在 LimeWire 中就绪：打开即可复制和分享。', done_cta: '完成', limit_nearby: '发送到附近设备不受限制。', too_large_cta: '免费登录', too_large_plans: '查看套餐', hourly_title: '本小时上传次数过多', hourly_body: '过去一小时内从您的网络发起的上传过多。请等待一小时后再试。', intercepted_body: '您网络中的防火墙、代理或杀毒软件在上传到达我们之前将其拦截。请尝试其他网络（例如移动数据），或咨询您的网络管理员。' },
};
function lwT(key, fallback) { return (LW_I18N[lwLang] || {})[key] || fallback; }




const LW_APP_LOCALES = ['ar', 'bn', 'de', 'es', 'fa', 'fr', 'id', 'it', 'ja', 'ko', 'pl', 'pt', 'ru', 'th', 'tr', 'uk', 'vi', 'zh'];
const lwAppLang = LW_APP_LOCALES.indexOf(lwLang) >= 0 ? lwLang : '';

const lwLinkBase = lwAppLang ? 'https://limewire.com/' + lwAppLang : 'https://limewire.com/';



const lwAuthUrl = 'https://limewire.com/auth' + (lwAppLang ? '?lang=' + lwAppLang : '');


function lwShowTooLarge(files) {
  let bytes = 0;
  try { Array.prototype.forEach.call(files || [], (f) => { bytes += (f && f.size) || 0; }); } catch (e) {   }
  const own = false;
  const signedIn = own && (() => { try { return localStorage.getItem('lw_signed_in') === '1'; } catch (e) { return false; } })();
  const track = (name) => { try { if (typeof gtag === 'function') gtag('event', name, { site: location.hostname, size_gb: Math.round(bytes / 1e8) / 10, limit_gb: 4, signed_in: signedIn ? 1 : 0 }); } catch (e) {   } };
  const plansUrl = lwLimitUrl();
  const auth = lwAuthUrl;
  const home = own ? '/files' : '/' + lwAppLang;
  const signInUrl = auth + (auth.indexOf('?') >= 0 ? '&' : '?') + 'redirectTo=' + encodeURIComponent(home);
  const target = own ? '' : ' target="_blank" rel="noopener"';
  const body = signedIn ? lwT('too_large_signed_body', 'Without an account you can send up to 4 GB at a time. A free LimeWire account sends up to 20 GB per transfer and keeps links for 7 days. Sign in, then pick the file again. Paid plans take up to 500 GB.') : lwT('too_large_body', 'Without an account you can send up to 4 GB at a time. A free LimeWire account sends up to 20 GB per transfer and keeps links for 7 days. Sign in, then pick the file again. Paid plans take up to 500 GB.');
  const main = signedIn
    ? '<a data-track="upload.too-large-files" class="in_login_signup_popup lw_modal_to_lw_btn lw_too_large_files" href="/files">' + lwT('too_large_files_cta', 'Open My Files') + '</a>'
    : '<a data-track="upload.too-large-signin" class="in_login_signup_popup lw_modal_to_lw_btn lw_too_large_signin" data-ga="too_large"' + target + ' href="' + signInUrl + '">' + lwT('too_large_cta', 'Sign in for free') + '</a>';
  const plans = '<a data-track="upload.too-large-plans" class="in_login_signup_popup lw_modal_to_lw_btn lw_btn_secondary lw_too_large_plans" data-ga="too_large"' + target + ' href="' + plansUrl + '">' + lwT('too_large_plans', 'See plans') + '</a>';
  const footer = $('body').find('.lw_modal_container .lw_modal_footer');
  const title = signedIn ? lwT('too_large_signed_title', 'Over 4 GB? Send it free with an account') : lwT('too_large_title', 'Over 4 GB? Send it free with an account');
  footer.append('<div class="in_login_signup_popup lw_modal_text"> <p><strong>' + title + '</strong></p> <p>' + body + '</p> </div> <div class="in_login_signup_popup lw_modal_cta">' + main + ' ' + plans + '</div>');
  footer.find('.lw_too_large_signin').on('click', () => track('upload_size_signin_click'));
  footer.find('.lw_too_large_files').on('click', () => track('upload_size_files_click'));
  footer.find('.lw_too_large_plans').on('click', () => track('upload_size_plans_click'));
  track('upload_size_refused');
}
 

 






let lwFailureShown = false;







const lwCompat = [];
try {
  if (typeof AbortController === 'function' && typeof AbortSignal === 'function') {
    const lwNoReason = () => new DOMException('signal is aborted without reason', 'AbortError');
    if (!('reason' in AbortSignal.prototype)) {
      const reasons = new WeakMap();
      const abort = AbortController.prototype.abort;
      AbortController.prototype.abort = function (reason) {
        if (!this.signal.aborted) { reasons.set(this.signal, reason === undefined ? lwNoReason() : reason); }
        return abort.call(this);
      };
      Object.defineProperty(AbortSignal.prototype, 'reason', {
        configurable: true,
        get() { return reasons.has(this) ? reasons.get(this) : (this.aborted ? lwNoReason() : undefined); },
      });
      lwCompat.push('abort-reason');
    }
    if (typeof AbortSignal.prototype.throwIfAborted !== 'function') {
      AbortSignal.prototype.throwIfAborted = function () { if (this.aborted) { throw this.reason; } };
      lwCompat.push('throw-if-aborted');
    }
  }
  if (window.crypto && window.crypto.getRandomValues && typeof window.crypto.randomUUID !== 'function') {
    window.crypto.randomUUID = () => {
      const b = window.crypto.getRandomValues(new Uint8Array(16));
      b[6] = (b[6] & 0x0f) | 0x40;
      b[8] = (b[8] & 0x3f) | 0x80;
      const h = Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
      return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20);
    };
    lwCompat.push('random-uuid');
  }
} catch (e) {   }



const lwRealMessage = (message) => {
  const text = message === undefined || message === null ? '' : String(message).trim();
  return /^(undefined|null|\[object object\])?$/i.test(text) ? '' : text;
};



const lwFT = (key, fallback) => (typeof lwT === 'function' ? lwT(key, fallback) : fallback);
const lwFAuthUrl = () => (typeof lwAuthUrl === 'string' ? lwAuthUrl : 'https://limewire.com/auth');




const lwLimitUrl = () => {
  const auth = lwFAuthUrl();
  const pricing = '/' + (typeof lwAppLang === 'string' && lwAppLang ? lwAppLang + '/' : '') + 'pricing';
  return auth + (auth.indexOf('?') >= 0 ? '&' : '?') + 'redirectTo=' + encodeURIComponent(pricing);
};



const lwFailureText = (message) => {
  const text = String(message || '');
  const files = /daily upload limit of ([\d\s,.]+) files/i.exec(text);
  if (files) {
    return {
      limit: true,
      title: lwFT('limit_title', 'Daily limit reached'),
      body: lwFT('limit_files_body', 'Up to {n} files a day can be sent from one address without an account. The counter resets at 00:00 UTC. A LimeWire account raises the limit.').replace('{n}', files[1].trim()),
    };
  }
  const bytes = /daily upload limit of ([^.]+)\./i.exec(text);
  if (bytes) {
    return {
      limit: true,
      title: lwFT('limit_title', 'Daily limit reached'),
      body: lwFT('limit_bytes_body', 'The daily upload volume from this address is used up ({limit}). The counter resets at 00:00 UTC. A LimeWire account raises the limit.').replace('{limit}', bytes[1].trim()),
    };
  }
  
  
  
  
  
  if (lwReasonOf(text) === 'rate_limit') {
    return { limit: false, wait: true, title: lwFT('hourly_title', 'Too many uploads this hour'), body: lwFT('hourly_body', 'Too many uploads have been started from your network in the last hour. Wait an hour, then try again.') };
  }
  
  
  if (lwReasonOf(text) === 'intercepted') {
    return { limit: false, title: lwFT('failed_title', 'Upload failed'), body: lwFT('intercepted_body', 'A firewall, proxy or antivirus on your network blocked this upload before it reached us. Try another network, such as mobile data, or ask your network administrator.') };
  }
  if (lwReasonOf(text) === 'source_read') {
    return { limit: false, title: lwFT('failed_title', 'Upload failed'), body: lwFT('unreadable_body', "This file can't be read from your device anymore — it may have changed, moved or still be syncing from the cloud. Save it to your device and select it again.") };
  }
  
  
  
  return { limit: false, title: lwFT('failed_title', 'Upload failed'), body: lwRealMessage(text) };
};



const lwReasonOf = (message) => {
  const text = String(message || '');
  if (/could not read the file from this device/i.test(text)) { return 'source_read'; }
  if (/xhr error|xhr stalled|failed to fetch|networkerror|network error|load failed|fetcherror/i.test(text)) { return 'connection'; }
  if (/array buffer allocation failed/i.test(text)) { return 'memory'; }
  
  if (/(sharing bucket|content item) limit exceeded/i.test(text)) { return 'rate_limit'; }
  
  
  
  if (/is not valid JSON/i.test(text) && /"Blocked by/i.test(text)) { return 'intercepted'; }
  return 'other';
};






const lwSignatureOf = (message) => String(message || '')
  .toLowerCase()
  .replace(/https?:\/\/\S+/g, '<url>')
  .replace(/[0-9a-f]{8,}/g, '<id>')
  .replace(/\d+([.,]\d+)?/g, '#')
  .replace(/\s+/g, ' ')
  .trim()
  .slice(0, 80) || 'empty';

















const LW_SENTRY_ENVELOPE = 'https://o4505008135340032.ingest.sentry.io/api/4505114707099648/envelope/?sentry_key=3914d239cc544007a8bc3b33c2e276e7&sentry_version=7&sentry_client=web%2F1';
const lwReportFailure = (code, message, reason, stage) => {
  try {
    if (code === 'upload_limit_reached' || typeof fetch !== 'function') { return; }
    
    const rate = typeof window.lwFailureSampleRate === 'number' ? window.lwFailureSampleRate : 0.1;
    if (Math.random() >= rate) { return; }
    const bytes = new Uint8Array(16);
    if (window.crypto && window.crypto.getRandomValues) { window.crypto.getRandomValues(bytes); }
    else { for (let i = 0; i < 16; i += 1) { bytes[i] = Math.floor(Math.random() * 256); } }
    const id = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
    
    
    
    let who = '';
    try {
      who = localStorage.getItem('lwReporterId') || '';
      if (!who) { who = 'sat-' + id.slice(0, 16); localStorage.setItem('lwReporterId', who); }
    } catch (e) { who = 'sat-' + id.slice(0, 16); }
    const host = location.host;
    const kind = String(code || 'none').slice(0, 64);
    const step = String(stage || 'unknown').slice(0, 64);
    const real = lwRealMessage(message);
    const value = real || (code ? kind : 'Upload failed without a reason from the browser (stage: ' + step + ')');
    const refused = reason === 'rate_limit' || reason === 'intercepted';
    const expected = reason === 'source_read' || refused;
    const event = {
      event_id: id,
      timestamp: Date.now() / 1000,
      platform: 'javascript',
      level: expected ? 'warning' : 'error',
      environment: 'production',
      logger: 'satellite-uploader',
      exception: { values: [{ type: 'SatelliteUploadFailed', value: value.slice(0, 500) }] },
      tags: {
        ...(refused ? {} : { 'upload.failed': 'true' }), 'upload.surface': 'satellite', 'upload.host': host, 'upload.reason': reason, 'upload.code': kind,
        'upload.stage': step, 'upload.compat': lwCompat.join(',') || 'native', 'upload.expected': expected ? 'true' : 'false',
      },
      fingerprint: refused ? ['satellite-upload-refused', reason] : reason === 'other'
        ? ['satellite-upload-failed', host, reason, kind, real ? lwSignatureOf(real) : 'no-reason']
        : ['satellite-upload-failed', host, reason, kind],
      user: { id: who },
      request: { url: location.origin + location.pathname, headers: { 'User-Agent': navigator.userAgent } },
      sdk: { name: 'web', version: '1' },
    };
    const body = [JSON.stringify({ event_id: id, sent_at: new Date().toISOString() }), JSON.stringify({ type: 'event' }), JSON.stringify(event)].join('\n');
    
    fetch(LW_SENTRY_ENVELOPE, { method: 'POST', body, keepalive: true, credentials: 'omit' }).catch(() => {});
  } catch (e) {   }
};




const lwUploadFirstFit = (result) => {
  const fit = Number(result && result.error && result.error.fit) || 0;
  try { return fit > 0 && typeof sharingBucketUpload.uploadFirst === 'function' ? fit : 0; } catch (e) { return 0; }
};

const lwUploadFirst = (modal, dialog, actions) => {
  lwFailureShown = false;
  actions.remove();
  modal.removeClass('has_upload_failure').addClass('initializing');
  dialog.html(dialog.data('lwOrig') || '');
  modal.find('.lw_loading_spinner').show();
  modal.find('.lw_modal_files_container').show();
  sharingBucketUpload.uploadFirst().catch((error) => {
    lwShowUploadFailure({ stage: 'upload-first', result: { ok: false, error: { code: 'upload_first', message: error && error.message } } });
  });
};

const lwShowUploadFailure = (uploadEntry) => {
  const result = uploadEntry && uploadEntry.result;
  if (!result || result.ok !== false) { return false; }
  if (lwFailureShown) { return true; }
  lwFailureShown = true;

  const info = lwFailureText(result.error && result.error.message);
  const modal = $('body').find('.lw_modal');
  modal.removeClass('initializing').addClass('has_upload_failure').show();
  modal.find('.lw_loading_spinner').hide();
  
  
  modal.find('.lw_modal_files_container').hide();

  const dialog = modal.find('.lw_redirect_dialog');
  
  if (dialog.data('lwOrig') === undefined) { dialog.data('lwOrig', dialog.html()); }
  dialog.empty();
  
  dialog.append($('<strong class="lw_failure_title"></strong>').text(info.title));
  dialog.append($('<br>'));
  dialog.append($('<span class="lw_failure_body"></span>').text(info.body));

  const actions = $('<div class="lw_modal_cta lw_failure_cta"></div>');
  if (info.limit) {
    const plans = $('<a data-track="upload.limit-plans" class="lw_modal_to_lw_btn lw_limit_plans" data-ga="limit" target="_blank" rel="noopener"></a>').attr('href', lwLimitUrl()).text(lwFT('switch_cta', 'Switch to LimeWire'));
    plans.on('click', () => { try { if (typeof gtag === 'function') gtag('event', 'limit_plans_click'); } catch (e) {   } });
    const fit = lwUploadFirstFit(result);
    if (fit > 0) {
      dialog.append($('<span class="lw_failure_body lw_failure_hint"></span>').text(lwFT('limit_left', 'You can still upload {n} files today.').replace('{n}', String(fit))));
      const first = $('<button data-track="upload.limit-upload-first" type="button" class="lw_modal_to_lw_btn lw_limit_upload_first"></button>')
        .text(lwFT('upload_first_cta', 'Upload the first {n} files now').replace('{n}', String(fit)));
      first.on('click', () => { lwUploadFirst(modal, dialog, actions); });
      actions.append(first);
      plans.addClass('lw_btn_secondary');
    }
    actions.append(plans);
    
    if (window.lwP2p) dialog.append($('<span class="lw_failure_body lw_failure_hint"></span>').text(lwFT('limit_nearby', 'Sending to a device nearby has no limit.')));
  }
  
  const retry = $('<button data-track="upload.failure-retry" type="button" class="lw_modal_to_lw_btn lw_btn_secondary lw_failure_retry"></button>')
    .text(info.limit || info.wait ? lwFT('done_cta', 'Done') : lwFT('retry_cta', 'Try again'));
  retry.on('click', () => { window.location.reload(); });
  actions.append(retry);
  modal.find('.lw_modal_footer').append(actions);

  try {
    if (typeof gtag === 'function') {
      gtag('event', 'upload_failed', { reason: (result.error && result.error.code) || 'unknown' });
    }
  } catch (e) {   }
  const rawMessage = result.error && result.error.message;
  lwReportFailure(result.error && result.error.code, rawMessage, lwReasonOf(rawMessage), uploadEntry.stage || uploadEntry.status);

  return true;
};
 

const isStaging = window.location?.href?.startsWith('https://staging.snapdrop.net');

const lwEnv = ['dev', 'stage'].find((e) => e === new URLSearchParams(window.location.search).get('lwenv')) || 'stage';
const lwAppBaseUrl = isStaging ? `https://${lwEnv}.bluegreenenv.com` : 'https://limewire.com';
const lwApiBaseUrl = isStaging ? `https://api-${lwEnv}.bluegreenenv.com` : 'https://api.limewire.com';
const libUrl = `${lwAppBaseUrl}/file-sharing-lib/file-sharing-lib.es.js`;
 




const lwEarly = { input: null, files: null, error: null, code: null };
const lwEarlyInputs = ['#select-files-input', '#upload-folder'].map((s) => document.querySelector(s)).filter(Boolean);
const lwEarlyZone = document.querySelector('#upload-drag-drop');




const lwEarlyLibFailed = () => lwShowUploadFailure({ stage: 'library', result: { ok: false, error: { code: lwEarly.code || 'library_load', message: '' } } });
const lwEarlyHold = () => {
  if (lwEarly.error) { lwEarlyLibFailed(); return; }
  $('body').find('.lw_modal').addClass('initializing').fadeIn();
};
const lwEarlyChange = (event) => { lwEarly.input = event.target; lwEarly.files = null; lwEarlyHold(); };
const lwEarlyOver = (event) => { event.preventDefault(); };
const lwEarlyDrop = (event) => {
  event.preventDefault();
  const files = Array.from((event.dataTransfer && event.dataTransfer.files) || []);
  if (!files.length) { return; }
  lwEarly.files = files; lwEarly.input = null; lwEarlyHold();
};
lwEarlyInputs.forEach((input) => input.addEventListener('change', lwEarlyChange));
if (lwEarlyZone) { lwEarlyZone.addEventListener('dragover', lwEarlyOver); lwEarlyZone.addEventListener('drop', lwEarlyDrop); }
let fileSharingLib;

const lwHostAnswers = () => Promise.race([
  fetch(`${lwAppBaseUrl}/robots.txt`, { mode: 'no-cors', cache: 'no-store' }).then(() => true, () => false),
  new Promise((resolve) => { setTimeout(() => resolve(false), 5000); }),
]);
const lwImportLib = async () => {
  try {
    return await import(libUrl);
  } catch (first) {
    
    await new Promise((resolve) => { setTimeout(resolve, 1500); });
    try {
      return await import(`${libUrl}?retry=1`);
    } catch (second) {
      lwEarly.code = (await lwHostAnswers()) ? 'library_load' : 'library_unreachable';
      throw second;
    }
  }
};


const lwAfterPaint = () => new Promise((resolve) => {
  if (document.readyState === 'complete') { resolve(); return; }
  window.addEventListener('load', () => resolve(), { once: true });
  setTimeout(resolve, 3000);
});
try {
  await lwAfterPaint();
  fileSharingLib = await lwImportLib();
} catch (error) {
  lwEarly.error = error || new Error('library_load');
  if (lwEarly.input || lwEarly.files) { lwEarlyLibFailed(); }
  throw error;
}
 

window.fileSharingLib = fileSharingLib;



var lwClaimStarted = false;





const lwShowLinkReady = (claimLink) => {
  const modal = $('body').find('.lw_modal');
  modal.addClass('has_link_ready');
  modal.find('.lw_loading_spinner').hide();
  const dialog = modal.find('.lw_redirect_dialog');
  dialog.empty();
  dialog.append($('<strong class="lw_failure_title"></strong>').text(lwT('ready_title', 'Your link is ready')));
  const body = $('<span class="lw_failure_body"></span>').text(lwT('ready_body', 'Your link is ready on LimeWire: open it to copy and share it.'));
  dialog.append(body);
  const actions = $('<div class="lw_modal_cta lw_failure_cta"></div>');
  const open = $('<a data-track="upload.link-open" class="lw_modal_to_lw_btn lw_link_open" target="_blank" rel="noopener"></a>')
    .attr({ href: claimLink, 'data-lw-tag': 'link' }).text(lwT('ready_open_cta', 'Open the link on LimeWire'));
  const done = $('<button data-track="upload.link-done" type="button" class="lw_modal_to_lw_btn lw_btn_secondary lw_link_done"></button>').text(lwT('done_cta', 'Done')).hide();
  done.on('click', () => { window.location.reload(); });
  open.on('click', () => {
    try { if (typeof gtag === 'function') gtag('event', 'link_open_click', { auto: 0 }); } catch (e) {   }
    body.text(lwT('ready_opened', 'It opened on LimeWire in a new tab. This page stays open to send more.'));
    done.show();
  });
  actions.append(open, done);
  modal.find('.lw_modal_footer').append(actions);
  try { if (typeof gtag === 'function') gtag('event', 'link_ready', { auto_open: 0 }); } catch (e) {   }
};




let lwRelay = null;
const lwRelayShareLink = () => {
  const relay = lwRelay;
  lwRelay = null;
  if (!relay) return;
  const hand = (url) => document.dispatchEvent(new CustomEvent('lw:share-link', { detail: { url, relay } }));
  Promise.resolve()
    .then(() => sharingBucketUpload.getSharingLink('tlza455s3j', { lwQuiet: true }))
    .then((shareLink) => {
      if (!shareLink) throw new Error('no share link');
      const url = new URL(shareLink);
      hand(url.href);
    })
    .catch((error) => {
      console.error('getSharingLink failed', error);
      hand('');
    });
};

var allFiles = [];
var filesUploaded = [];

const uploadFilesInput = document.querySelector('#select-files-input');
const uploadFolderInput = document.querySelector('#upload-folder');
const uploadDragDrop = document.querySelector('#upload-drag-drop');
const uploadEntriesElement = document.querySelector('#upload-entries');

const { Upload, getDataTransferFiles, getUploadEntryIcon, getFileExtension, getFileSize, canUploadAllFiles } = window.fileSharingLib;

const createHtmlElement = (htmlString) => {
  const div = document.createElement('div');
  
  return div.firstChild;
}
const getUploadEntryHtml = (uploadEntry) => {
  const { result } = uploadEntry;

  const resultText = result ? result.ok ? 'Uploaded' : result.error.message : '';
  const error = result && !result.ok;
  const success = result && result.ok;
  const preview = uploadEntry.previews[0];
  const icon = getUploadEntryIcon(uploadEntry);

  
}

const sharingBucketUpload = new Upload({
  apiBaseUrl: lwApiBaseUrl,
  linkBaseUrl: isStaging ? lwAppBaseUrl : lwLinkBase,
  shareLinkBaseUrl: lwAppBaseUrl,
  sharingBucketName: (files) => {
    return files[0].name;
  },
  entryAdded: (uploadEntry) => {
    const uploadEntryElement = createHtmlElement(getUploadEntryHtml(uploadEntry));

    $('body').find('.lw_modal').removeClass('initializing').show();

    $('body').find('.lw_modal_files_container').append('<div data-upload-id="' + uploadEntry.id + '" data-upload-size="' + uploadEntry.file.size + '" class="lw_modal_file"><div class="lw_file_name">' + uploadEntry.file.name + '</div><div class="lw_file_size">' + getFileSize(uploadEntry.file.size) + '</div><div class="lw_file_progress"><div class="lw_progress_bar" style="width: 0%"></div><div class="lw_progress_percentage">0%</div></div><div class="lw_file_icon"></div></div>');

  },
  entryUpdated: (uploadEntry) => {
    if (lwShowUploadFailure(uploadEntry)) { return; }
    const uploadEntryElement = document.querySelector('#upload-entry-' + uploadEntry.id);

    var numberOfFiles = parseInt($('body').find('[data-upload-id]').length);

    $('body').find('[data-upload-id]').each(function () {

      if ($.inArray(uploadEntry.id, allFiles) == -1) {
        allFiles.push(uploadEntry.id);
      }

      if ($(this).attr('data-upload-id') == uploadEntry.id) {

        
        

        var progress100 = (uploadEntry.file.uploadProgress * 100).toFixed(0);

        $(this).find('.lw_file_progress').attr('data-upload-progress', progress100);
        $(this).find('.lw_file_progress .lw_progress_bar').css('width', progress100 + '%');
        $(this).find('.lw_file_progress .lw_progress_percentage').text(progress100 + '%');

        if (uploadEntry.file.uploadProgress == 1 && ($.inArray(uploadEntry.id, filesUploaded) == -1)) {
          filesUploaded.push(uploadEntry.id);
        }

        
        
      }

    });

    if (allFiles.length == filesUploaded.length && !lwClaimStarted) {
      lwClaimStarted = true;

      $('body').find('.lw_redirect_dialog span').text(lwT('redirect', 'Redirecting you to LimeWire ...'));

      sharingBucketUpload.getClaimLink('tlza455s3j', true).then(lwShowLinkReady).finally(lwRelayShareLink);
    }
  }
});



uploadFilesInput.addEventListener('change', (event) => {
  const { target } = event;
  
  lwRelay = window.lwP2pRelay || null;
  window.lwP2pRelay = null;

  $('body').find('.lw_modal').addClass('initializing').fadeIn();
	
  if (sharingBucketUpload.canUploadAllFiles(target.files)) {
    sharingBucketUpload.addEntries(target.files);
  }
  else {
    console.log('Too big!');

	  $('body').find('.lw_modal').addClass('has_login_signup_popup').fadeIn();
	  lwShowTooLarge(target.files);
    
  }
});

uploadFolderInput.addEventListener('change', (event) => {
  const { target } = event;
  lwRelay = null;

  $('body').find('.lw_modal').addClass('initializing').fadeIn();
	
  if (sharingBucketUpload.canUploadAllFiles(target.files)) {
    sharingBucketUpload.addEntries(target.files);
  }
  else {
    console.log('Too big!');

	  $('body').find('.lw_modal').addClass('has_login_signup_popup').fadeIn();
	  lwShowTooLarge(target.files);
    
  }
});

uploadDragDrop.addEventListener('dragover', (event) => {
  event.preventDefault();
});
uploadDragDrop.addEventListener('drop', async (event) => {
  event.preventDefault();

  $('body').find('.lw_modal').addClass('initializing').fadeIn();
	
  const files = await getDataTransferFiles(event.dataTransfer);
  if (canUploadAllFiles(files.flat())) {
    files.forEach((fileDescriptors) => {
      sharingBucketUpload.addEntries(fileDescriptors);
    });  
  } else {
    console.log('Too big!');

	  $('body').find('.lw_modal').addClass('has_login_signup_popup').fadeIn();
	  lwShowTooLarge(files.flat());
    
  }
});

 


var array = [
    "Aardvark",
    "Albatross",
    "Alligator",
    "Alpaca",
    "Ant",
    "Anteater",
    "Antelope",
    "Ape",
    "Armadillo",
    "Donkey",
    "Baboon",
    "Badger",
    "Barracuda",
    "Bat",
    "Bear",
    "Beaver",
    "Bee",
    "Bison",
    "Boar",
    "Buffalo",
    "Butterfly",
    "Camel",
    "Capybara",
    "Caribou",
    "Cassowary",
    "Cat",
    "Caterpillar",
    "Cattle",
    "Chamois",
    "Cheetah",
    "Chicken",
    "Chimpanzee",
    "Chinchilla",
    "Chough",
    "Clam",
    "Cobra",
    "Cockroach",
    "Cod",
    "Cormorant",
    "Coyote",
    "Crab",
    "Crane",
    "Crocodile",
    "Crow",
    "Curlew",
    "Deer",
    "Dinosaur",
    "Dog",
    "Dogfish",
    "Dolphin",
    "Dotterel",
    "Dove",
    "Dragonfly",
    "Duck",
    "Dugong",
    "Dunlin",
    "Eagle",
    "Echidna",
    "Eel",
    "Eland",
    "Elephant",
    "Elk",
    "Emu",
    "Falcon",
    "Ferret",
    "Finch",
    "Fish",
    "Flamingo",
    "Fly",
    "Fox",
    "Frog",
    "Gaur",
    "Gazelle",
    "Gerbil",
    "Giraffe",
    "Gnat",
    "Gnu",
    "Goat",
    "Goldfinch",
    "Goldfish",
    "Goose",
    "Gorilla",
    "Goshawk",
    "Grasshopper",
    "Grouse",
    "Guanaco",
    "Gull",
    "Hamster",
    "Hare",
    "Hawk",
    "Hedgehog",
    "Heron",
    "Herring",
    "Hippopotamus",
    "Hornet",
    "Horse",
    "Human",
    "Hummingbird",
    "Hyena",
    "Ibex",
    "Ibis",
    "Jackal",
    "Jaguar",
    "Jay",
    "Jellyfish",
    "Kangaroo",
    "Kingfisher",
    "Koala",
    "Kookabura",
    "Kouprey",
    "Kudu",
    "Lapwing",
    "Lark",
    "Lemur",
    "Leopard",
    "Lion",
    "Llama",
    "Lobster",
    "Locust",
    "Loris",
    "Louse",
    "Lyrebird",
    "Magpie",
    "Mallard",
    "Manatee",
    "Mandrill",
    "Mantis",
    "Marten",
    "Meerkat",
    "Mink",
    "Mole",
    "Mongoose",
    "Monkey",
    "Moose",
    "Mosquito",
    "Mouse",
    "Mule",
    "Narwhal",
    "Newt",
    "Nightingale",
    "Octopus",
    "Okapi",
    "Opossum",
    "Oryx",
    "Ostrich",
    "Otter",
    "Owl",
    "Oyster",
    "Panther",
    "Parrot",
    "Partridge",
    "Peafowl",
    "Pelican",
    "Penguin",
    "Pheasant",
    "Pig",
    "Pigeon",
    "Pony",
    "Porcupine",
    "Porpoise",
    "Quail",
    "Quelea",
    "Quetzal",
    "Rabbit",
    "Raccoon",
    "Rail",
    "Ram",
    "Rat",
    "Raven",
    "Red deer",
    "Red panda",
    "Reindeer",
    "Rhinoceros",
    "Rook",
    "Salamander",
    "Salmon",
    "Sand Dollar",
    "Sandpiper",
    "Sardine",
    "Scorpion",
    "Seahorse",
    "Seal",
    "Shark",
    "Sheep",
    "Shrew",
    "Skunk",
    "Snail",
    "Snake",
    "Sparrow",
    "Spider",
    "Spoonbill",
    "Squid",
    "Squirrel",
    "Starling",
    "Stingray",
    "Stinkbug",
    "Stork",
    "Swallow",
    "Swan",
    "Tapir",
    "Tarsier",
    "Termite",
    "Tiger",
    "Toad",
    "Trout",
    "Turkey",
    "Turtle",
    "Viper",
    "Vulture",
    "Wallaby",
    "Walrus",
    "Wasp",
    "Weasel",
    "Whale",
    "Wildcat",
    "Wolf",
    "Wolverine",
    "Wombat",
    "Woodcock",
    "Woodpecker",
    "Worm",
    "Wren",
    "Yak",
    "Zebra"
];

 


(() => {
  const track = (name, params) => {
    if (typeof window.gtag !== 'function') return;
    try {
      window.gtag('event', name, { site: location.hostname, ...params });
    } catch (error) {
      console.error('upload analytics failed', error);
    }
  };

  const measure = (files) => {
    try {
      const list = Array.from(files ?? []).flat();
      return {
        file_count: list.length,
        size_mb: Math.round(list.reduce((sum, file) => sum + (file?.size || 0), 0) / 1048576),
      };
    } catch (error) {
      return {};
    }
  };

  let startReported = false;

  const originalAddEntries = sharingBucketUpload.addEntries.bind(sharingBucketUpload);
  sharingBucketUpload.addEntries = (files, ...rest) => {
    
    if (!startReported) {
      startReported = true;
      track('upload_started', measure(files));
    }
    return originalAddEntries(files, ...rest);
  };

  const originalCanUpload = sharingBucketUpload.canUploadAllFiles.bind(sharingBucketUpload);
  sharingBucketUpload.canUploadAllFiles = (files, ...rest) => {
    const allowed = originalCanUpload(files, ...rest);
    if (!allowed) {
      track('upload_blocked_size', measure(files));
    }
    return allowed;
  };

  
  ['getSharingLink', 'getClaimLink'].forEach((method) => {
    if (typeof sharingBucketUpload[method] !== 'function') return;
    const original = sharingBucketUpload[method].bind(sharingBucketUpload);
    sharingBucketUpload[method] = (...args) => {
      
      if (!(args[1] && args[1].lwQuiet)) track('upload_completed', {});
      return original(...args);
    };
  });

  
  window.jQuery?.(document).on('lw:modal-closed', () => {
    startReported = false;
  });
})();

 
(() => {
  lwEarlyInputs.forEach((input) => input.removeEventListener('change', lwEarlyChange));
  if (lwEarlyZone) { lwEarlyZone.removeEventListener('dragover', lwEarlyOver); lwEarlyZone.removeEventListener('drop', lwEarlyDrop); }
  if (lwEarly.input && lwEarly.input.files && lwEarly.input.files.length) {
    lwEarly.input.dispatchEvent(new Event('change'));
  } else if (lwEarly.files) {
    try {
      const transfer = new DataTransfer();
      lwEarly.files.forEach((file) => transfer.items.add(file));
      uploadFilesInput.files = transfer.files;
      uploadFilesInput.dispatchEvent(new Event('change'));
    } catch (e) {
      
      if (sharingBucketUpload.canUploadAllFiles(lwEarly.files)) { sharingBucketUpload.addEntries(lwEarly.files); }
    }
  }
})();
 
