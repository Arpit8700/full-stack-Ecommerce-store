from rest_framework import serializers
from .models import Cart

class CartSerializer(serializers.ModelSerializer):

    product_name = serializers.CharField(
        source="product.name",
        read_only=True
    )

    class Meta:
        model = Cart
        fields = [
            "id",
            "user",
            "product",
            "product_name",
            "quantity"
        ]       