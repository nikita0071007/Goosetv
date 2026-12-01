# Источники фирменных значков

Значки служат для обозначения соответствующих приложений в макете. Сами сторонние приложения в APK не включены и не устанавливаются. Торговые марки принадлежат их владельцам; MIT проекта не передаёт прав на эти марки.

- YouTube: https://www.youtube.com/s/desktop/12d6b690/img/favicon_144x144.png
- Firefox: https://www.mozilla.org/media/protocol/img/logos/firefox/browser/logo.eb1324e44442.svg
- VLC: https://raw.githubusercontent.com/videolan/vlc/master/share/icons/256x256/vlc.png (VideoLAN, GPL; исходник PNG сохранён без изменений).
- ВКонтакте, Кинопоиск, Kodi, Telegram, Spotify, Plex, Twitch: SVG из https://github.com/simple-icons/simple-icons/tree/develop/icons (Simple Icons, CC0; дополнительные правила брендов сохраняются). Имена файлов соответствуют брендам, кроме `vk.svg`.
- VK: фирменные цвета и монограмма сверены с брендбуком https://brand.vklanding.com/ и https://vk.company.ru/ru/press/identity/. Исходный vk.svg сохранён; vk-color.svg задаёт фирменные синий/белый цвета. Та же монограмма использована в res/drawable/vk_icon.xml для ярлыка сайта.

В Android значки установленных приложений загружаются через PackageManager. Логотипы макета не подменяют их; VK-вектор используется, только когда нативного приложения нет.

## Обновление 1.6.0

Ресурсы brand_* в Android и store_* в макете получены из изображений карточек Google Play: YouTube (com.google.android.youtube.tv), Кинопоиск (ru.kinopoisk.tv), VK (com.vkontakte.android), RUTUBE (rtb.mobile.android). Точные URL: store-sources.json. Google Play: https://www.gstatic.com/android/market_images/web/play_prism_512dp.png. Иконки принадлежат правообладателям; MIT проекта не перелицензирует их. Они идентифицируют сервисы, не означают партнёрство. На установленном приложении приоритет у его собственной иконки. VPN — собственный нейтральный значок выбора; затем показывается иконка выбранной программы.
