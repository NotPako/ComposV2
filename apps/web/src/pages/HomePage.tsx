import { Button, Space } from 'antd';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRightOutlined } from '@ant-design/icons';
import { WaveformBackground } from '@/components/common/WaveformBackground';
import { useAuth } from '@/hooks/useAuth';
import styles from './HomePage.module.css';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

export const HomePage = () => {
  const { t } = useTranslation();
  const { profile } = useAuth();

  return (
    <section className={styles.hero}>
      <WaveformBackground />

      <motion.div
        className={styles.content}
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        <motion.div className={styles.eyebrow} variants={fadeUp}>
          <span className={styles.eyebrowDot} />
          {t('home.eyebrow')}
        </motion.div>

        <motion.h1 className={styles.title} variants={fadeUp}>
          <span className={styles.titleAccent}>{t('home.titleA')}</span>{' '}
          {t('home.titleB')} {t('home.titleC')}
        </motion.h1>

        <motion.p className={styles.subtitle} variants={fadeUp}>
          {t('home.subtitle')}
        </motion.p>

        <motion.div variants={fadeUp}>
          {profile ? (
            <Link to="/mycompos">
              <Button type="primary" size="large" icon={<ArrowRightOutlined />} iconPosition="end">
                {t('home.goToMyCompos')}
              </Button>
            </Link>
          ) : (
            <Space size="middle" className={styles.ctas}>
              <Link to="/register">
                <Button
                  type="primary"
                  size="large"
                  icon={<ArrowRightOutlined />}
                  iconPosition="end"
                >
                  {t('home.ctaPrimary')}
                </Button>
              </Link>
              <Link to="/explore">
                <Button size="large">{t('home.ctaSecondary')}</Button>
              </Link>
            </Space>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
};
