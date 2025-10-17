# Sandy's Max - E-Commerce Website

Modern, responsive e-commerce website for Sandy's Max handbag store. Built with Next.js, TypeScript, and Tailwind CSS.

![Sandy's Max](https://img.shields.io/badge/Next.js-15.3-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-38B2AC?style=flat-square&logo=tailwind-css)

## 🌟 Features

- **Modern Design**: Clean, professional UI with smooth animations
- **Shopping Cart**: Fully functional cart with localStorage persistence
- **Product Catalog**: 6+ handbag products with multiple color variants
- **Responsive**: Mobile-first design that works on all devices
- **Contact Form**: Easy way for customers to get in touch
- **Shipping**: $3 flat rate shipping automatically calculated

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ or Bun installed
- Git installed

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR-USERNAME/sandys-max-website.git
cd sandys-max-website
```

2. Install dependencies:
```bash
bun install
# or
npm install
```

3. Run the development server:
```bash
bun run dev
# or
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
sandys-max-improved/
├── src/
│   ├── app/              # Next.js app router pages
│   │   ├── page.tsx      # Homepage
│   │   ├── products/     # Products catalog
│   │   └── contact/      # Contact page
│   ├── components/       # React components
│   │   ├── ui/          # UI components (buttons, cards, etc.)
│   │   ├── header.tsx   # Navigation header
│   │   ├── footer.tsx   # Footer
│   │   └── cart-sheet.tsx # Shopping cart
│   └── lib/             # Utilities and data
│       ├── products.ts  # Product data
│       └── cart-context.tsx # Shopping cart logic
├── public/              # Static files
└── package.json         # Dependencies
```

## 🛠️ Built With

- **[Next.js 15](https://nextjs.org/)** - React framework
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety
- **[Tailwind CSS](https://tailwindcss.com/)** - Styling
- **[shadcn/ui](https://ui.shadcn.com/)** - UI components
- **[Lucide Icons](https://lucide.dev/)** - Icons
- **[Bun](https://bun.sh/)** - Fast JavaScript runtime

## 📦 Available Scripts

```bash
bun run dev      # Start development server
bun run build    # Build for production
bun run start    # Start production server
bun run lint     # Run linter
```

## 🎨 Customization

### Update Products
Edit `src/lib/products.ts` to add/remove/modify products.

### Change Shipping Fee
Edit the `SHIPPING_FEE` constant in `src/lib/cart-context.tsx`.

### Update Contact Info
Modify contact details in:
- `src/components/footer.tsx`
- `src/app/contact/page.tsx`

## 📧 Contact Information

- **Phone**: 701-964-9823
- **Email**: Sandykoromago2store@gmail.com

## 📄 License

© 2025 Sandy's Max. All rights reserved.

## 🤝 Contributing

This is a private business website. For questions or suggestions, please contact the business owner.

## 📝 Notes

- Product images are hosted externally
- Shopping cart data persists in browser localStorage
- Contact form opens user's email client
