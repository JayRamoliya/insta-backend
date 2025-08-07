🔐 Auth APIs
POST /api/signup – Create new account

POST /api/login – Login with email/password

POST /api/logout – (Optional, if using tokens)

POST /api/refresh-token – Refresh access token

👤 User APIs
GET /api/users/:id – Get single user by ID

GET /api/users – Get all users (with pagination)

PUT /api/users/:id – Update user profile

DELETE /api/users/:id – Delete user

POST /api/users/:id/follow – Follow a user

POST /api/users/:id/unfollow – Unfollow a user

GET /api/users/:id/followers – Get followers of user

GET /api/users/:id/following – Get following users

🖼️ Post APIs
POST /api/posts – Create post

GET /api/posts – Get all posts (home feed)

GET /api/posts/:id – Get single post by ID

PUT /api/posts/:id – Edit a post

DELETE /api/posts/:id – Delete a post

POST /api/posts/:id/like – Like a post

POST /api/posts/:id/unlike – Unlike a post

GET /api/users/:id/posts – Get all posts by a user

💬 Comment APIs
POST /api/posts/:id/comments – Add comment

GET /api/posts/:id/comments – Get comments for post

DELETE /api/comments/:commentId – Delete comment

🔔 Notification APIs
GET /api/notifications – Get all notifications for current user

POST /api/notifications – Create notification (used internally)

PUT /api/notifications/:id/read – Mark as read

💌 Message / Chat APIs (if chat system is added)
POST /api/conversations – Start a conversation

GET /api/conversations – Get user's conversations

POST /api/messages – Send message

GET /api/messages/:conversationId – Get all messages in a conversation

📁 File Upload APIs
POST /api/upload – Upload image (used for profile pic, post media)

⚙️ Settings (Optional)
GET /api/settings – Get user settings

PUT /api/settings – Update settings