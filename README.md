# index.html

深空當鋪（Probably Stolen）化學與水處理計算輔助器，附 3D 列印機總表。直接開啟 `index.html` 即可離線使用；`tailwind.css` 須放在同一資料夾。

改動 `index.html` 的 class 後，重新產生樣式：

```sh
npx tailwindcss@3.4.19 -c tailwind.config.js -o tailwind.css --minify
```