
import axios from 'axios'

export const getApiErrorMessage = (
  error: unknown,
  fallback = 'An unexpected error occurred.'
): string => {
  if (!axios.isAxiosError(error)) {
    if (error instanceof Error) {
      switch (error.message) {
        case 'ADMIN_ACCESS_REQUIRED':
          return 'This account does not have administrator access.'

        default:
          return fallback
      }
    }

    return fallback
  }

  if (axios.isCancel(error)) {
    return fallback
  }

  if (!error.response) {
    return 'Unable to connect to the server. Check your connection.'
  }

  switch (error.response.status) {
    case 400:
    case 422:
      return 'The submitted information is invalid.'

    case 401:
      return 'Your session is invalid or has expired.'

    case 403:
      return 'You do not have permission to perform this action.'

    case 404:
      return 'The requested resource was not found.'

    case 405:
      return 'This operation is not supported.'

    case 408:
      return 'The request timed out. Please try again.'

    case 409:
      return 'This operation conflicts with the current resource state.'

    case 429:
      return 'Too many requests. Please try again later.'

    case 500:
    case 502:
    case 503:
    case 504:
      return 'The server encountered an error. Please try again later.'

    default:
      return fallback
  }
}
