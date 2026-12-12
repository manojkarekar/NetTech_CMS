from django.http import JsonResponse
from django.views.decorators.http import require_GET


@require_GET
def api_home(request):
    """Simple test/health-check endpoint for the Nettech India CMS API."""
    return JsonResponse(
        {
            "status": "ok",
            "service": "Nettech India CMS API",
            "version": "v1",
            "message": "Backend API is running.",
            "endpoints": {
                "home": "/",
                "api_v1": "/api/v1/",
                "admin": "/admin/",
            },
        }
    )
