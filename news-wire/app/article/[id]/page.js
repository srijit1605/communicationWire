"use client"
import React from 'react';
import styles from "../../page.module.css";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import RightHandWidget from '@/components/RightHandWidgets/RightHandWidget';

import { articles } from '@/app/helper'
import News from '@/components/News/News';

const ArticlePage = ({ params }) => {
  const article = articles.find((item) => String(item.id) === String(params.id));

  if (!article) {
    return (
      <div className={styles.main} style={{ padding: '40px 16px', textAlign: 'center' }}>
        <h2>Article not found</h2>
        <p>The article you&apos;re looking for doesn&apos;t exist.</p>
      </div>
    );
  }

  return (
    <div className={styles.main}>
      <Container className={styles.heroContainerAlignment}>
        <Row className={styles.rowGutter}>
          <Col sm={12} md={8}>
            <News article={article} />
          </Col>
          <Col sm={12} md={4}>
            <RightHandWidget /> 
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default ArticlePage;
