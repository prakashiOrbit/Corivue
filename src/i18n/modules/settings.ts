// Screen-specific keys for the settings / notifications / misc screen group.
// Shared keys (tabs.*, nav.*, common.*) live in common.ts and are reused directly.
export const settings = {
  en: {
    // Notifications screen
    'notif.markAllRead': 'Mark all read',
    'notif.emptyState': "You're all caught up.",

    // Notification settings screen
    'notifSettings.intro': 'Choose which notifications Corivue sends you.',
    'notifSettings.fertile.title': 'Fertile window',
    'notifSettings.fertile.body': 'Alerts when you enter your fertile window and around ovulation.',
    'notifSettings.phNudge.title': 'pH nudges',
    'notifSettings.phNudge.body': 'Reminders and "consider testing" nudges based on pH readings.',
    'notifSettings.battery.title': 'Device battery',
    'notifSettings.battery.body': 'Low-battery and charging reminders for your sensor.',
    'notifSettings.sync.title': 'Sync updates',
    'notifSettings.sync.body': 'Confirmations when your device data syncs.',

    // More screen
    'more.soon': 'Soon',
    'more.logOut': 'Log Out',

    // Privacy screen
    'privacy.intro': "Your reproductive-health data is sensitive. You control how it's used.",
    'privacy.consent': 'CONSENT',
    'privacy.dataUse.title': 'Data use',
    'privacy.dataUse.body': 'Allow Corivue to process your cycle data for personalized insights.',
    'privacy.reproductiveHealth.title': 'Reproductive health',
    'privacy.reproductiveHealth.body': 'Consent to processing of sensitive reproductive-health data.',
    'privacy.clinicianSharing.title': 'Clinician sharing',
    'privacy.clinicianSharing.body': 'Allow sharing data with healthcare providers you authorize.',
    'privacy.analytics.title': 'Anonymous analytics',
    'privacy.analytics.body': 'Help improve Corivue with de-identified usage analytics.',
    'privacy.yourData': 'YOUR DATA',
    'privacy.exportData': 'Export my data',
    'privacy.deleteData': 'Delete all my data',
    'privacy.note': 'Export shares a JSON copy of your profile, consent, and logs. Delete erases them from this device.',
    'privacy.deleteAlertTitle': 'Delete all data',
    'privacy.deleteAlertBody': 'This permanently removes your profile, logs, and consent from this device. This cannot be undone.',
    'privacy.delete': 'Delete',
    'privacy.exportFailedTitle': 'Export failed',
    'privacy.exportFailedBody': 'Could not prepare your data export.',

    // Clinician share screen
    'clinician.intro': "Share a clinical summary with your healthcare provider. Data is exported in the FHIR standard so it's compatible with clinical systems.",
    'clinician.summary': 'SUMMARY',
    'clinician.patient': 'Patient',
    'clinician.cycle': 'Cycle',
    'clinician.latestTemp': 'Latest temperature',
    'clinician.latestPh': 'Latest pH',
    'clinician.viewFhir': '▸ View FHIR preview',
    'clinician.hideFhir': '▾ Hide FHIR preview',
    'clinician.share': 'Share with clinician',
    'clinician.shareFailedTitle': 'Share failed',
    'clinician.shareFailedBody': 'Could not open the share sheet.',

    // Profile edit screen
    'profileEdit.name': 'Name',
    'profileEdit.cycleLength': 'Average cycle length (days)',
    'profileEdit.lastPeriod': 'Last period start date',
    'profileEdit.dateFormat': 'Format: YYYY-MM-DD',
    'profileEdit.save': 'Save Changes',

    // Settings screen
    'settings.preferences': 'PREFERENCES',
    'settings.appearance': 'Appearance',
    'settings.light': 'Light',
    'settings.tempUnits': 'Temperature units',
    'settings.darkMode': 'Dark mode',
    'settings.about': 'ABOUT',
    'settings.version': 'Version',
    'settings.build': 'Build',
    'settings.logOut': 'Log Out',
    'settings.logoutAlertTitle': 'Log out',
    'settings.logoutAlertBody': 'Are you sure you want to log out?',
  },
  fr: {
    // Notifications screen
    'notif.markAllRead': 'Tout marquer comme lu',
    'notif.emptyState': 'Vous êtes à jour.',

    // Notification settings screen
    'notifSettings.intro': 'Choisissez les notifications que Corivue vous envoie.',
    'notifSettings.fertile.title': 'Fenêtre de fertilité',
    'notifSettings.fertile.body': "Alertes lorsque vous entrez dans votre fenêtre de fertilité et autour de l'ovulation.",
    'notifSettings.phNudge.title': 'Rappels de pH',
    'notifSettings.phNudge.body': 'Rappels et suggestions de test basés sur les mesures de pH.',
    'notifSettings.battery.title': "Batterie de l'appareil",
    'notifSettings.battery.body': 'Rappels de batterie faible et de charge pour votre capteur.',
    'notifSettings.sync.title': 'Mises à jour de synchronisation',
    'notifSettings.sync.body': 'Confirmations lorsque les données de votre appareil se synchronisent.',

    // More screen
    'more.soon': 'Bientôt',
    'more.logOut': 'Se déconnecter',

    // Privacy screen
    'privacy.intro': 'Vos données de santé reproductive sont sensibles. Vous contrôlez leur utilisation.',
    'privacy.consent': 'CONSENTEMENT',
    'privacy.dataUse.title': 'Utilisation des données',
    'privacy.dataUse.body': 'Autorisez Corivue à traiter les données de votre cycle pour des analyses personnalisées.',
    'privacy.reproductiveHealth.title': 'Santé reproductive',
    'privacy.reproductiveHealth.body': 'Consentement au traitement des données sensibles de santé reproductive.',
    'privacy.clinicianSharing.title': 'Partage avec le médecin',
    'privacy.clinicianSharing.body': 'Autorisez le partage des données avec les professionnels de santé que vous autorisez.',
    'privacy.analytics.title': 'Analyses anonymes',
    'privacy.analytics.body': "Aidez à améliorer Corivue avec des analyses d'utilisation anonymisées.",
    'privacy.yourData': 'VOS DONNÉES',
    'privacy.exportData': 'Exporter mes données',
    'privacy.deleteData': 'Supprimer toutes mes données',
    'privacy.note': "L'exportation partage une copie JSON de votre profil, de vos consentements et de vos journaux. La suppression les efface de cet appareil.",
    'privacy.deleteAlertTitle': 'Supprimer toutes les données',
    'privacy.deleteAlertBody': 'Cela supprime définitivement votre profil, vos journaux et vos consentements de cet appareil. Cette action est irréversible.',
    'privacy.delete': 'Supprimer',
    'privacy.exportFailedTitle': "Échec de l'exportation",
    'privacy.exportFailedBody': "Impossible de préparer l'exportation de vos données.",

    // Clinician share screen
    'clinician.intro': "Partagez un résumé clinique avec votre professionnel de santé. Les données sont exportées au format standard FHIR pour être compatibles avec les systèmes cliniques.",
    'clinician.summary': 'RÉSUMÉ',
    'clinician.patient': 'Patiente',
    'clinician.cycle': 'Cycle',
    'clinician.latestTemp': 'Dernière température',
    'clinician.latestPh': 'Dernier pH',
    'clinician.viewFhir': "▸ Voir l'aperçu FHIR",
    'clinician.hideFhir': "▾ Masquer l'aperçu FHIR",
    'clinician.share': 'Partager avec le médecin',
    'clinician.shareFailedTitle': 'Échec du partage',
    'clinician.shareFailedBody': "Impossible d'ouvrir la fenêtre de partage.",

    // Profile edit screen
    'profileEdit.name': 'Nom',
    'profileEdit.cycleLength': 'Durée moyenne du cycle (jours)',
    'profileEdit.lastPeriod': 'Date de début des dernières règles',
    'profileEdit.dateFormat': 'Format : AAAA-MM-JJ',
    'profileEdit.save': 'Enregistrer les modifications',

    // Settings screen
    'settings.preferences': 'PRÉFÉRENCES',
    'settings.appearance': 'Apparence',
    'settings.light': 'Clair',
    'settings.tempUnits': 'Unités de température',
    'settings.darkMode': 'Mode sombre',
    'settings.about': 'À PROPOS',
    'settings.version': 'Version',
    'settings.build': 'Build',
    'settings.logOut': 'Se déconnecter',
    'settings.logoutAlertTitle': 'Se déconnecter',
    'settings.logoutAlertBody': 'Voulez-vous vraiment vous déconnecter ?',
  },
  ar: {
    // Notifications screen
    'notif.markAllRead': 'تحديد الكل كمقروء',
    'notif.emptyState': 'أنتِ على اطّلاع بكل شيء.',

    // Notification settings screen
    'notifSettings.intro': 'اختاري الإشعارات التي يرسلها لكِ تطبيق Corivue.',
    'notifSettings.fertile.title': 'نافذة الخصوبة',
    'notifSettings.fertile.body': 'تنبيهات عند دخولكِ نافذة الخصوبة وحول فترة الإباضة.',
    'notifSettings.phNudge.title': 'تنبيهات درجة الحموضة',
    'notifSettings.phNudge.body': 'تذكيرات واقتراحات لإجراء الفحص بناءً على قراءات درجة الحموضة.',
    'notifSettings.battery.title': 'بطارية الجهاز',
    'notifSettings.battery.body': 'تذكيرات انخفاض البطارية والشحن للمستشعر الخاص بكِ.',
    'notifSettings.sync.title': 'تحديثات المزامنة',
    'notifSettings.sync.body': 'تأكيدات عند مزامنة بيانات جهازكِ.',

    // More screen
    'more.soon': 'قريباً',
    'more.logOut': 'تسجيل الخروج',

    // Privacy screen
    'privacy.intro': 'بيانات صحتكِ الإنجابية حساسة. أنتِ تتحكمين في كيفية استخدامها.',
    'privacy.consent': 'الموافقة',
    'privacy.dataUse.title': 'استخدام البيانات',
    'privacy.dataUse.body': 'اسمحي لتطبيق Corivue بمعالجة بيانات دورتكِ للحصول على رؤى مخصّصة.',
    'privacy.reproductiveHealth.title': 'الصحة الإنجابية',
    'privacy.reproductiveHealth.body': 'الموافقة على معالجة بيانات الصحة الإنجابية الحساسة.',
    'privacy.clinicianSharing.title': 'المشاركة مع الطبيب',
    'privacy.clinicianSharing.body': 'اسمحي بمشاركة البيانات مع مقدمي الرعاية الصحية الذين تفوّضينهم.',
    'privacy.analytics.title': 'تحليلات مجهولة الهوية',
    'privacy.analytics.body': 'ساعدي في تحسين Corivue من خلال تحليلات استخدام مجهولة الهوية.',
    'privacy.yourData': 'بياناتكِ',
    'privacy.exportData': 'تصدير بياناتي',
    'privacy.deleteData': 'حذف جميع بياناتي',
    'privacy.note': 'التصدير يشارك نسخة JSON من ملفكِ الشخصي وموافقاتكِ وسجلاتكِ. الحذف يمحوها من هذا الجهاز.',
    'privacy.deleteAlertTitle': 'حذف جميع البيانات',
    'privacy.deleteAlertBody': 'سيؤدي هذا إلى إزالة ملفكِ الشخصي وسجلاتكِ وموافقاتكِ نهائياً من هذا الجهاز. لا يمكن التراجع عن هذا الإجراء.',
    'privacy.delete': 'حذف',
    'privacy.exportFailedTitle': 'فشل التصدير',
    'privacy.exportFailedBody': 'تعذّر تحضير تصدير بياناتكِ.',

    // Clinician share screen
    'clinician.intro': 'شاركي ملخّصاً سريرياً مع مقدّم الرعاية الصحية الخاص بكِ. يتم تصدير البيانات بمعيار FHIR لتكون متوافقة مع الأنظمة السريرية.',
    'clinician.summary': 'الملخّص',
    'clinician.patient': 'المريضة',
    'clinician.cycle': 'الدورة',
    'clinician.latestTemp': 'آخر درجة حرارة',
    'clinician.latestPh': 'آخر درجة حموضة',
    'clinician.viewFhir': '▸ عرض معاينة FHIR',
    'clinician.hideFhir': '▾ إخفاء معاينة FHIR',
    'clinician.share': 'المشاركة مع الطبيب',
    'clinician.shareFailedTitle': 'فشلت المشاركة',
    'clinician.shareFailedBody': 'تعذّر فتح نافذة المشاركة.',

    // Profile edit screen
    'profileEdit.name': 'الاسم',
    'profileEdit.cycleLength': 'متوسط طول الدورة (بالأيام)',
    'profileEdit.lastPeriod': 'تاريخ بدء آخر دورة شهرية',
    'profileEdit.dateFormat': 'التنسيق: YYYY-MM-DD',
    'profileEdit.save': 'حفظ التغييرات',

    // Settings screen
    'settings.preferences': 'التفضيلات',
    'settings.appearance': 'المظهر',
    'settings.light': 'فاتح',
    'settings.tempUnits': 'وحدات درجة الحرارة',
    'settings.darkMode': 'الوضع الداكن',
    'settings.about': 'حول',
    'settings.version': 'الإصدار',
    'settings.build': 'البناء',
    'settings.logOut': 'تسجيل الخروج',
    'settings.logoutAlertTitle': 'تسجيل الخروج',
    'settings.logoutAlertBody': 'هل أنتِ متأكدة من رغبتكِ في تسجيل الخروج؟',
  },
  nl: {
    // Notifications screen
    'notif.markAllRead': 'Alles als gelezen markeren',
    'notif.emptyState': 'Je bent helemaal bij.',

    // Notification settings screen
    'notifSettings.intro': 'Kies welke meldingen Corivue je stuurt.',
    'notifSettings.fertile.title': 'Vruchtbare periode',
    'notifSettings.fertile.body': 'Meldingen wanneer je vruchtbare periode begint en rond de ovulatie.',
    'notifSettings.phNudge.title': 'pH-herinneringen',
    'notifSettings.phNudge.body': 'Herinneringen en "overweeg een test"-tips op basis van pH-metingen.',
    'notifSettings.battery.title': 'Apparaatbatterij',
    'notifSettings.battery.body': 'Herinneringen bij een lage batterij en voor het opladen van je sensor.',
    'notifSettings.sync.title': 'Synchronisatie-updates',
    'notifSettings.sync.body': 'Bevestigingen wanneer je apparaatgegevens synchroniseren.',

    // More screen
    'more.soon': 'Binnenkort',
    'more.logOut': 'Uitloggen',

    // Privacy screen
    'privacy.intro': 'Je reproductieve gezondheidsgegevens zijn gevoelig. Jij bepaalt hoe ze worden gebruikt.',
    'privacy.consent': 'TOESTEMMING',
    'privacy.dataUse.title': 'Gegevensgebruik',
    'privacy.dataUse.body': 'Sta Corivue toe je cyclusgegevens te verwerken voor gepersonaliseerde inzichten.',
    'privacy.reproductiveHealth.title': 'Reproductieve gezondheid',
    'privacy.reproductiveHealth.body': 'Toestemming voor de verwerking van gevoelige reproductieve gezondheidsgegevens.',
    'privacy.clinicianSharing.title': 'Delen met arts',
    'privacy.clinicianSharing.body': 'Sta het delen van gegevens toe met zorgverleners die je machtigt.',
    'privacy.analytics.title': 'Anonieme statistieken',
    'privacy.analytics.body': 'Help Corivue te verbeteren met geanonimiseerde gebruiksstatistieken.',
    'privacy.yourData': 'JOUW GEGEVENS',
    'privacy.exportData': 'Mijn gegevens exporteren',
    'privacy.deleteData': 'Al mijn gegevens verwijderen',
    'privacy.note': 'Exporteren deelt een JSON-kopie van je profiel, toestemmingen en logboeken. Verwijderen wist ze van dit apparaat.',
    'privacy.deleteAlertTitle': 'Alle gegevens verwijderen',
    'privacy.deleteAlertBody': 'Dit verwijdert je profiel, logboeken en toestemmingen permanent van dit apparaat. Dit kan niet ongedaan worden gemaakt.',
    'privacy.delete': 'Verwijderen',
    'privacy.exportFailedTitle': 'Exporteren mislukt',
    'privacy.exportFailedBody': 'Kon je gegevensexport niet voorbereiden.',

    // Clinician share screen
    'clinician.intro': 'Deel een klinische samenvatting met je zorgverlener. Gegevens worden geëxporteerd in de FHIR-standaard, zodat ze compatibel zijn met klinische systemen.',
    'clinician.summary': 'SAMENVATTING',
    'clinician.patient': 'Patiënte',
    'clinician.cycle': 'Cyclus',
    'clinician.latestTemp': 'Laatste temperatuur',
    'clinician.latestPh': 'Laatste pH',
    'clinician.viewFhir': '▸ FHIR-voorbeeld bekijken',
    'clinician.hideFhir': '▾ FHIR-voorbeeld verbergen',
    'clinician.share': 'Delen met arts',
    'clinician.shareFailedTitle': 'Delen mislukt',
    'clinician.shareFailedBody': 'Kon het deelvenster niet openen.',

    // Profile edit screen
    'profileEdit.name': 'Naam',
    'profileEdit.cycleLength': 'Gemiddelde cycluslengte (dagen)',
    'profileEdit.lastPeriod': 'Startdatum laatste menstruatie',
    'profileEdit.dateFormat': 'Formaat: JJJJ-MM-DD',
    'profileEdit.save': 'Wijzigingen opslaan',

    // Settings screen
    'settings.preferences': 'VOORKEUREN',
    'settings.appearance': 'Weergave',
    'settings.light': 'Licht',
    'settings.tempUnits': 'Temperatuureenheden',
    'settings.darkMode': 'Donkere modus',
    'settings.about': 'OVER',
    'settings.version': 'Versie',
    'settings.build': 'Build',
    'settings.logOut': 'Uitloggen',
    'settings.logoutAlertTitle': 'Uitloggen',
    'settings.logoutAlertBody': 'Weet je zeker dat je wilt uitloggen?',
  },
  de: {
    // Notifications screen
    'notif.markAllRead': 'Alle als gelesen markieren',
    'notif.emptyState': 'Du bist auf dem neuesten Stand.',

    // Notification settings screen
    'notifSettings.intro': 'Wähle, welche Benachrichtigungen Corivue dir sendet.',
    'notifSettings.fertile.title': 'Fruchtbares Fenster',
    'notifSettings.fertile.body': 'Hinweise, wenn dein fruchtbares Fenster beginnt und rund um den Eisprung.',
    'notifSettings.phNudge.title': 'pH-Erinnerungen',
    'notifSettings.phNudge.body': 'Erinnerungen und „Test erwägen“-Hinweise auf Basis der pH-Messwerte.',
    'notifSettings.battery.title': 'Geräteakku',
    'notifSettings.battery.body': 'Erinnerungen bei niedrigem Akkustand und zum Laden deines Sensors.',
    'notifSettings.sync.title': 'Synchronisierungs-Updates',
    'notifSettings.sync.body': 'Bestätigungen, wenn deine Gerätedaten synchronisiert werden.',

    // More screen
    'more.soon': 'Bald',
    'more.logOut': 'Abmelden',

    // Privacy screen
    'privacy.intro': 'Deine reproduktiven Gesundheitsdaten sind sensibel. Du bestimmst, wie sie verwendet werden.',
    'privacy.consent': 'EINWILLIGUNG',
    'privacy.dataUse.title': 'Datennutzung',
    'privacy.dataUse.body': 'Erlaube Corivue, deine Zyklusdaten für personalisierte Einblicke zu verarbeiten.',
    'privacy.reproductiveHealth.title': 'Reproduktive Gesundheit',
    'privacy.reproductiveHealth.body': 'Einwilligung in die Verarbeitung sensibler reproduktiver Gesundheitsdaten.',
    'privacy.clinicianSharing.title': 'Teilen mit Ärztin/Arzt',
    'privacy.clinicianSharing.body': 'Erlaube das Teilen von Daten mit von dir autorisierten Gesundheitsdienstleistern.',
    'privacy.analytics.title': 'Anonyme Analysen',
    'privacy.analytics.body': 'Hilf mit anonymisierten Nutzungsanalysen, Corivue zu verbessern.',
    'privacy.yourData': 'DEINE DATEN',
    'privacy.exportData': 'Meine Daten exportieren',
    'privacy.deleteData': 'Alle meine Daten löschen',
    'privacy.note': 'Der Export teilt eine JSON-Kopie deines Profils, deiner Einwilligungen und Protokolle. Löschen entfernt sie von diesem Gerät.',
    'privacy.deleteAlertTitle': 'Alle Daten löschen',
    'privacy.deleteAlertBody': 'Dies entfernt dein Profil, deine Protokolle und Einwilligungen dauerhaft von diesem Gerät. Das kann nicht rückgängig gemacht werden.',
    'privacy.delete': 'Löschen',
    'privacy.exportFailedTitle': 'Export fehlgeschlagen',
    'privacy.exportFailedBody': 'Dein Datenexport konnte nicht vorbereitet werden.',

    // Clinician share screen
    'clinician.intro': 'Teile eine klinische Zusammenfassung mit deiner Ärztin oder deinem Arzt. Die Daten werden im FHIR-Standard exportiert und sind so mit klinischen Systemen kompatibel.',
    'clinician.summary': 'ZUSAMMENFASSUNG',
    'clinician.patient': 'Patientin',
    'clinician.cycle': 'Zyklus',
    'clinician.latestTemp': 'Letzte Temperatur',
    'clinician.latestPh': 'Letzter pH-Wert',
    'clinician.viewFhir': '▸ FHIR-Vorschau anzeigen',
    'clinician.hideFhir': '▾ FHIR-Vorschau ausblenden',
    'clinician.share': 'Mit Ärztin/Arzt teilen',
    'clinician.shareFailedTitle': 'Teilen fehlgeschlagen',
    'clinician.shareFailedBody': 'Das Teilen-Menü konnte nicht geöffnet werden.',

    // Profile edit screen
    'profileEdit.name': 'Name',
    'profileEdit.cycleLength': 'Durchschnittliche Zykluslänge (Tage)',
    'profileEdit.lastPeriod': 'Beginn der letzten Periode',
    'profileEdit.dateFormat': 'Format: JJJJ-MM-TT',
    'profileEdit.save': 'Änderungen speichern',

    // Settings screen
    'settings.preferences': 'PRÄFERENZEN',
    'settings.appearance': 'Erscheinungsbild',
    'settings.light': 'Hell',
    'settings.tempUnits': 'Temperatureinheiten',
    'settings.darkMode': 'Dunkelmodus',
    'settings.about': 'ÜBER',
    'settings.version': 'Version',
    'settings.build': 'Build',
    'settings.logOut': 'Abmelden',
    'settings.logoutAlertTitle': 'Abmelden',
    'settings.logoutAlertBody': 'Möchtest du dich wirklich abmelden?',
  },
};
