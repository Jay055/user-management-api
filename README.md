# User Management API

This API is built with Node.js, Express, TypeScript, and MongoDB to manage users.

It exposes a `/users/:id` endpoint that retrieves a user by ID if their age is greater than 21.
We've also exposed a `/users` endpoint to list all users with a query parameter minAge and a seeding script for easy testing.

## Pre-requisites

Before getting started, ensure you have the following:

-   `git` client
-   Docker Compose CLI

## Run Locally

Run the test instance:

Build and run the API:

```sh
$ docker compose up -d --build
```

API can be accessed at http://localhost:3000

## Live Demo

Deployed on AWS EC2:

* List users (>21):
http://52.90.31.84:3000/users
http://52.90.31.84:3000/users?minAge=31

* Get single user (>21):
http://52.90.31.84:3000/users/68c01e1df98d81d66f13737b
