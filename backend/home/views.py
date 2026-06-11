from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.http import Http404
import uuid

from django.core.cache import cache

# Create your views here.

class Home(APIView):
    # cache.set("all_data", {})
    all_data = cache.get("all_data", {})
    # data = {
    #     "title":None,
    #     "body":None,
    # }
    def get_object(self, pk):
        try:
            return self.all_data.get(pk)
        except :
            raise Http404

    def get(self, request, pk=None):
        if pk :
            data = self.get_object(pk)
            return Response(data, status=status.HTTP_200_OK)
        return Response(self.all_data, status=status.HTTP_200_OK)

    def post(self, request):
        data = {}
        print("request", request.data)
        # self.data["id"] = request.data["id"]
        data["title"] = request.data["title"]
        data["body"] = request.data["body"]
        id = str(uuid.uuid4())
        # print()
        if request :
            self.all_data[id] = data
            cache.set("all_data",data)
            return Response(self.all_data, status=status.HTTP_201_CREATED)
        return Response(status=status.HTTP_400_BAD_REQUEST)
    

    def delete(self, request, pk):
        self.all_data.pop(pk)
        cache.set("all_data", self.all_data)
        return Response(status=status.HTTP_204_NO_CONTENT)