# PlanEasy Events: Animated Enquiry Form (Indore)

HTML, CSS aur vanilla JavaScript. Koi backend, paid API ya build step nahi.

## GitHub pe live kaise kare (zero se, laptop se)

Aapko ye URL milega: `https://planeasyevents.github.io` (naam available hona chahiye).

1. https://github.com/signup pe naya account banao, **username: `planeasyevents`**.
   Ye taken ho to kuch aur lo, jaise `planeasyindore`.
2. Upar **+** > **New repository**. Repository name bilkul ye: `planeasyevents.github.io`
   (yani `USERNAME.github.io`). **Public** rakho > **Create repository**.
3. Zip ko laptop pe **Extract** karo (zip file khud upload nahi karni).
4. Repo me **uploading an existing file** pe click karo. Extract kiye folder ke andar jao,
   sab select karo (`index.html`, `style.css`, `script.js`, `README.md`, `assets` folder)
   aur drag karke chhod do. **Commit changes** dabao.
5. **Settings > Pages > Source: Deploy from a branch > main > / (root) > Save**.
6. 2-5 minute baad `https://planeasyevents.github.io` kholo. Live!

`index.html` repo me sabse bahar dikhna chahiye, kisi folder ke andar nahi.

Purane account pe hi karna ho: naya repo `planeasy` banao, step 3-6 same.
URL: `https://rudrarangri30-dotcom.github.io/planeasy/`

## Apni real photos lagani ho

`assets/<event>/` me har event ke 7 images hai:
`hero.webp` (16:9), `decor.webp`, `stage.webp`, `closeup.webp` (4:3),
`thumb-1.webp`, `thumb-2.webp`, `thumb-3.webp` (1:1).
Apni photo ko WebP banao, same naam do aur replace kar do. Code change nahi karna.
Abhi ke images is website ke liye bane original illustrations hai.

## Kya badalna ho to

- WhatsApp number: `script.js` me `ADMIN_WA`
- Headings, decoration options, event names: `script.js` me `THEMES`
- Theme colours: `style.css` me `body[data-theme=...]`
