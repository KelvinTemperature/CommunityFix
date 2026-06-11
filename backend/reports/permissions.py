from rest_framework.permissions import BasePermission, SAFE_METHODS

class IsOwnerOrAuthority(BasePermission):
    def has_object_permission(self, request, view, obj):
        # Anyone can read
        if request.method in SAFE_METHODS:
            return True
        # Owner can edit/delete their own report
        if obj.reported_by == request.user:
            return True
        # Authority and admin can do anything
        return request.user.role in ['authority', 'admin']