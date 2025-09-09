# User Management API

This API is built with Node.js, Express, TypeScript, and MongoDB to manage users.

It exposes a `/users/:id` endpoint that retrieves a user by ID if their age is greater than 21.
We've also exposed a `/users` endpoint to list all users and a seeding script for easy testing.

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
