import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>Hello, my name is Justin Vince M. Sunga. I'm 21 years old and I live in Mexico, Pampanga. My hobbies are playing games and listening to R&B music. My favorite song is "Chicago Freestyle" by Drake and Giveon. I also love any food with vegetables. In five years, I see myself playing games professionally. </p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}