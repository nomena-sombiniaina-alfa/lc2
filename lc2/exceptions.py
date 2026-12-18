
import logging

from rest_framework.views import exception_handler

logger = logging.getLogger("django.request")

MESSAGES = {
    400: "Bad request",
    401: "Unauthorized",
    403: "Forbidden",
    404: "Not found",
    405: "Method not allowed",
    429: "Too many requests",
    500: "Internal server error",
}


def lc2_exception_handler(exc, context):
    request = context.get("request")

    response = exception_handler(exc, context)

    if response is None:
        return None

    code = response.status_code

    if code >= 500:
        logger.error(
            "%s %s | HTTP %s | %s",
            request.method,
            request.path,
            code,
            type(exc).__name__,
        )
    elif code >= 400:
        logger.warning(
            "%s %s | HTTP %s | %s",
            request.method,
            request.path,
            code,
            type(exc).__name__,
        )

    response.data = {
        "message": MESSAGES.get(code, "Request failed")
    }

    return response
