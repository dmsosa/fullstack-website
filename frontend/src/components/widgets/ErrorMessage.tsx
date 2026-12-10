import React from "react";
import { Alert, Button } from "react-bootstrap";

export interface ErrorMessageProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  title = "No se pudo cargar el contenido",
  message = "Ocurrió un problema al obtener los datos. Por favor, inténtalo de nuevo.",
  onRetry,
  retryLabel = "Reintentar",
  className = "",
}) => {
  return (
    <Alert
      variant="danger"
      className={`d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-3 p-4 shadow-sm ${className}`.trim()}
      role="alert"
    >
      <div>
        <Alert.Heading as="h5" className="fw-bold mb-1">
          {title}
        </Alert.Heading>
        <p className="mb-0 small">{message}</p>
      </div>

      {onRetry && (
        <Button
          variant="outline-danger"
          size="sm"
          onClick={onRetry}
          className="flex-shrink-0 fw-semibold"
        >
          {retryLabel}
        </Button>
      )}
    </Alert>
  );
};

export default ErrorMessage;