# Valley Harvest Inn (React + Vite)

Run: `npm install` then `npm run dev`   |   Build: `npm run build`

## Pages (alag-alag tab)
Home, Rooms, Amenities, Gallery, About, Contact — `src/pages/` (har page ka `.jsx` aur `.css` alag, koi subfolder nahi).
Header aur Footer — `src/components/` (`Header.jsx/.css`, `Footer.jsx/.css`).

## Kahan kya badlein
- **Text, rooms, phone, email, address, reviews**: `src/data.js`
- **Saari photos ke links**: `src/images.js` (Unsplash photo ID badlo). Link na chale to `public/images/` ki backup photo dikhti hai.
- **Logo**: `src/assets/logo.png` (transparent, full color). Tab icon: `public/favicon.png`
- **Colors**: `src/styles.css` ke top par (`--main` footer/topbar ka dark green; `--leaf` light green, `--sun` yellow)
- **Font**: Inter (Google Fonts, `index.html`)

## Dhyan dein
- Contact form "Send enquiry" par guest ka email app khulta hai (`mailto:`) aur enquiry `hotel.email` ko jaati hai. Asli email `src/data.js` me daalna zaroori hai. Backend/online booking engine chahiye to alag se jodna hoga.
- Reviews `src/data.js` me sample hain. Live karne se pehle asli guest reviews daalein.
- Phone, email aur address abhi placeholder hain.
