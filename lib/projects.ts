export type Project = {
  title: string
  description: string
  tech: string[]
  github?: string
  demo?: string
}

export const projects: Project[] = [
  {
  title: 'Portfolio Website',
  description: 'Personal portfolio designed and developed with Next.js, Tailwind, and Framer Motion, showcasing cloud, frontend, and AI projects. Deployed on AWS using S3, CloudFront, Route 53, and GitHub Actions for CI/CD.',
  tech: ['Next.js', 'TailwindCSS', 'Framer Motion', 'TypeScript', 'AWS S3', 'AWS CloudFront', 'Route 53', 'GitHub Actions'],
  github: 'https://github.com/AkwerigbeO/portfolio-website',
  },

  {
    title: 'Terraform AWS EKS Setup',
    description: 'Provisioned EKS cluster using Terraform with VPC networking.',
    tech: ['Terraform', 'AWS', 'EKS', 'VPC'],
    github: 'https://github.com/AkwerigbeO/Terraform-AWS-VPC-setup',
  },
  {
    title: 'FareCalc API (Lambda + API Gateway)',
    description: 'Serverless fare calculation API integrated with frontend.',
    tech: ['AWS Lambda', 'API Gateway', 'TypeScript'],
    github: 'https://github.com/AkwerigbeO/fare-calc-api',
  },
  {
    title: 'Cloud Todo App',
    description: 'Full-stack todo app leveraging AWS cloud services.',
    tech: ['AWS', 'React', 'Node.js', 'DynamoDB'],
    github: 'https://github.com/AkwerigbeO/cloud-todo-app',
  },
  

  {
    title: 'Cloudly (Static Website)',
    description: 'Lightweight static site deployed on AWS S3 + CloudFront.',
    tech: ['S3', 'CloudFront', 'HTML/CSS'],
    github: 'https://github.com/AkwerigbeO/cloudly-landing-page',
  },
]