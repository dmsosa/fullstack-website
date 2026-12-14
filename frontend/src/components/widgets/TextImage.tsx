import React from 'react';
import { Row, Col, Badge } from 'react-bootstrap';
import { Link } from 'react-router';

export interface TextImageAction {
  label: string;
  url: string;
}

export interface TextImageProps {
  img: string;
  title: string;
  lines: string[];
  topHeader?: string;
  imgClass?: string;
  contentClass?: string;
  action?: TextImageAction;
}

export const TextImage: React.FC<TextImageProps> = ({
  img,
  title,
  lines,
  topHeader,
  imgClass = "",
  contentClass = "",
  action,
}) => {
  return (
    <>
      {/* Absolut positionierter topHeader (Badge) */}
      {topHeader && (
        <Badge
          bg="secondary"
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
          <img
            src={img}
            alt={title}
            className={`w-100 d-block mw-100 ${imgClass}`}
          />
        </Col>

        {/* Text-Bereich: Mobile 12 Spalten (voll), Desktop 8 Spalten */}
        <Col xs={12} md={6}>
          <div
          className={`d-flex flex-column justify-content-center px-2 py-3 ${contentClass}`}
          >
            <h2 className="fw-bold mb-1">{title}</h2>
            {lines.map((line) => (
              <p key={line} className='text-body-emphasis'>{line}</p>
            ))}
            {action && (
              <Link
                to={action.url}
                className="btn btn-outline-primary align-self-start mt-2"
              >
                {action.label}
              </Link>
            )}
          </div>
        </Col>
      </Row>
    </>
  );
};
