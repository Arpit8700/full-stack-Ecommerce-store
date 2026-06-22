from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import Cart
from .serializers import CartSerializer
from products.models import Product

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_to_cart(request):
    print("User:", request.user)

    product_id = request.data.get("product")
    quantity = request.data.get("quantity", 1)

    product = Product.objects.get(id=product_id)

    cart = Cart.objects.create(
        user=request.user,
        product=product,
        quantity=quantity
    )
    serializer = CartSerializer(cart)
    return Response(serializer.data)   


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def view_cart(request):
    print("User:", request.user)
    cart = Cart.objects.filter(user=request.user)
    print("TOTAL CART ITEMS =", cart.count())
    serializer = CartSerializer(cart, many=True)
    return Response(serializer.data)