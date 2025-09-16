# 🌐 Portfolio Website

A personal portfolio showcasing my **skills, projects, and experience**.  
Built with **Next.js, TailwindCSS, and Framer Motion**, and deployed on **AWS S3 + CloudFront** for global performance and scalability.

---

## 🚀 Features
- Responsive and modern UI with **TailwindCSS**
- Smooth animations using **Framer Motion**
- Fast static export with **Next.js**
- Deployed on **AWS S3** and accelerated via **CloudFront CDN**
- **HTTPS enabled** (via CloudFront + ACM)
- Easy to update with `npm run build && npm run export`

---

## 🛠️ Tech Stack
- **Frontend:** Next.js, TailwindCSS, Framer Motion, TypeScript  
- **Deployment:** AWS S3, AWS CloudFront (with ACM for SSL)  
- **Version Control:** GitHub  

---

## 📂 Project Structure
portfolio-website/
├── components/ # Reusable UI components
├── pages/ # Next.js pages (Home, Projects, Contact, etc.)
├── public/ # Static assets (images, icons, etc.)
├── styles/ # Global styles
├── out/ # Exported static site (for S3 upload)
└── README.md


---

## 📦 Deployment Steps

### 1. Build & Export Static Files
```bash
npm run build
👉 Output is generated in the out/ folder.

2. Upload to S3

Create an S3 bucket (static website hosting enabled).

Upload the contents of the out/ folder.

3. Set Up CloudFront

Create a CloudFront distribution pointing to your S3 bucket.

Enable HTTPS (ACM) and caching for better performance.

4. Access Your Portfolio

Use the CloudFront distribution URL.

Optionally, map a custom domain via Route 53.

🖼️ Architecture Diagram
graph TD
  user[User Browser]
  cf[CloudFront Distribution\nHTTPS, caching, global CDN]
  s3[S3 Bucket\nStatic Website Hosting]
  user --> cf
  cf --> s3
  %% Optional integrations
  route53[Route 53 (DNS)] --> cf
  acm[ACM (TLS certificate)] -.-> cf

🔗 Links

GitHub Repo: Your Repo Link

Live Demo: CloudFront URL

📌 Future Improvements

Add blog section with MDX support

Integrate contact form with AWS Lambda + SES

Set up CI/CD pipeline with GitHub Actions + AWS CLI
