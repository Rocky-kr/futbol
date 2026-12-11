import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

export default function Home() {
  return (
    <Layout
      title="All About Barça"
      description="FUTBOL.KR - 축구 뉴스와 아카이브">

      <header className="hero hero--primary text--center">
        <div className="container">
          <Heading as="h1" className="hero__title">
            FUTBOL.KR
          </Heading>
          <p className="hero__subtitle">
            All About Barça
          </p>
          <div className={styles.buttons}>
            <Link
              className="button button--secondary button--lg"
              to="/docs/intro">
              아카이브 둘러보기
            </Link>
          </div>
        </div>
      </header>

      <main className="container margin-vert--xl">
        <div className="row">
          <div className="col col--4">
            <Heading as="h2">뉴스</Heading>
            <p>축구계의 최신 소식과 이야기</p>
            <Link to="/blog">뉴스 보기 →</Link>
          </div>

          <div className="col col--4">
            <Heading as="h2">아카이브</Heading>
            <p>축구의 역사와 기록</p>
            <Link to="/docs/intro">아카이브 보기 →</Link>
          </div>

          <div className="col col--4">
            <Heading as="h2">경기 일정</Heading>
            <p>경기 일정 및 결과</p>
            <p>Coming Soon</p>
          </div>
        </div>
      </main>

    </Layout>
  );
}