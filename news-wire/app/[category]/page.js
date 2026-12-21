"use client"

import React from 'react'
import { useParams } from 'next/navigation';
import styles from "../page.module.css";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import CategoryLeftHandWidget from '@/components/CategoryLeftHandWidget/CategoryLeftHandWidget';
import RightHandWidget from '@/components/RightHandWidgets/RightHandWidget';

const CategoryPage = () => {
  const params = useParams();
  const rawCategory = Array.isArray(params?.category) ? params.category[0] : params?.category;
  const category = decodeURIComponent(rawCategory || '');
  return (
    <div className={styles.main}>
      <h2 style={{ textTransform: 'capitalize', padding: '12px 16px 0' }}>{category}</h2>
      <Container className={styles.heroContainerAlignment}>
        <Row className={styles.rowGutter}>
          <Col sm={12} md={8}>
            <CategoryLeftHandWidget category={category} />
          </Col>
          <Col sm={12} md={4}>
            <RightHandWidget />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default CategoryPage