POST http://localhost:5000/api/auth/register

{
  "username": "jayram",
  "email": "jay@gmail.com",
  "password": "123456"
}


POST http://localhost:5000/api/auth/login

{
  "email": "sneh@gmail.com",
  "password": "123456"
}


GET http://localhost:5000/api/user/me

Authorization Bearer Token


POST http://localhost:5000/api/posts

Authorization Bearer Token

from-data

caption ""
image ""


GET http://localhost:5000/api/posts


GET http://localhost:5000/api/posts/me
Authorization Bearer Token


PUT http://localhost:5000/api/posts/:id/like
Authorization Bearer Token

PUT http://localhost:5000/api/posts/:id/unlike
Authorization Bearer Token

PUT http://localhost:5000/api/posts/:id/comment
Authorization Bearer Token
{
  "text": "Amazing post!"
}

DELETE http://localhost:5000/api/posts/:id
Authorization Bearer Token



GET /api/user/:id
Authorization: Bearer <token>


PUT /api/user/follow/:id
Authorization: Bearer <token>


PUT /api/user/unfollow/:id
Authorization: Bearer <token>


GET /api/user/suggest/follow
Authorization: Bearer <token>
