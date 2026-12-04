import React from 'react';
import { Card, Row, Col, Badge } from 'react-bootstrap';

export interface TextImageProps {
  img: string;
  title: string;
  subtitle: string;
  topHeader?: string;
  imgStyles?: Record<string, any>;
  contentStyles?: Record<string, any>;
}

export const TextImage: React.FC<TextImageProps> = ({
  img,
  title,
  subtitle,
  topHeader,
  imgStyles = {},
  contentStyles = {},
}) => {
  return (
    <Card className="position-relative overflow-hidden border shadow-sm mb-3">
      {/* Absolut positionierter topHeader (Badge) */}
      {topHeader && (
        <Badge
          bg="danger"
          className="position-absolute top-0 start-0 m-3"
          style={{ zIndex: 10 }}
        >
          {topHeader}
        </Badge>
      )}

      {/* Row & Col steuern das Umschalten von Mobile (vertikal) zu Desktop (horizontal) */}
      <Row className="g-0 align-items-center">
        {/* Bild-Bereich: Mobile 12 Spalten (voll), Desktop 4 Spalten */}
        <Col xs={12} md={6}>
          <Card.Img
            src={img}
            alt={title}
            style={{
                ...imgStyles,
              objectFit: 'cover',
            }}
          />
        </Col>

        {/* Text-Bereich: Mobile 12 Spalten (voll), Desktop 8 Spalten */}
        <Col xs={12} md={6}>
          <Card.Body
          className="d-flex flex-column justify-content-center p-3"
          style={contentStyles}
          >
            <Card.Title className="fw-bold mb-1">{title}</Card.Title>
            <Card.Text className="text-muted mb-0">{subtitle}</Card.Text>
          </Card.Body>
        </Col>
      </Row>
    </Card>
  );
};
