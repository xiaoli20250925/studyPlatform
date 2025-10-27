-- Sample data for testing the n8n Tutorial Hub
-- Run this after setting up the main schema

-- Sample articles
INSERT INTO public.articles (slug, title, description, content, is_premium, is_published, category, tags, seo_title, seo_description, reading_time, published_at) VALUES
(
  'getting-started-with-n8n',
  'Getting Started with n8n Workflow Automation',
  'A comprehensive beginner''s guide to n8n workflow automation. Learn the basics and create your first workflow.',
  '# Getting Started with n8n Workflow Automation

n8n is a powerful workflow automation tool that helps you connect apps and automate tasks without writing code. In this tutorial, we''ll cover the basics of getting started with n8n.

## What is n8n?

n8n (pronounced "n-eight-n") is an open-source workflow automation tool that allows you to:

- Connect different apps and services
- Automate repetitive tasks
- Build complex workflows visually
- Self-host or use the cloud version

## Installation

There are several ways to install n8n:

### Using npm

```bash
npm install n8n -g
n8n start
```

### Using Docker

```bash
docker run -it --rm \
  --name n8n \
  -p 5678:5678 \
  n8nio/n8n
```

### Cloud Version

Sign up for n8n Cloud at [n8n.io](https://n8n.io) for a hosted solution.

## Creating Your First Workflow

1. **Open n8n**: Navigate to http://localhost:5678 in your browser
2. **Create a new workflow**: Click the "+" button
3. **Add a trigger node**: This starts your workflow
4. **Add action nodes**: These perform tasks
5. **Connect the nodes**: Draw connections between nodes
6. **Test your workflow**: Click "Execute Workflow"

## Next Steps

Explore more tutorials to learn advanced techniques!',
  false,
  true,
  'Getting Started',
  ARRAY['beginner', 'tutorial', 'basics', 'installation'],
  'Getting Started with n8n - Complete Beginner Guide',
  'Learn n8n workflow automation from scratch. Step-by-step tutorial for beginners.',
  8,
  NOW()
),
(
  'n8n-webhook-tutorial',
  'Building Webhooks with n8n',
  'Learn how to create and use webhooks in n8n to trigger workflows from external services.',
  '# Building Webhooks with n8n

Webhooks are a powerful way to trigger n8n workflows from external services. This tutorial covers everything you need to know about webhooks in n8n.

## What are Webhooks?

Webhooks allow external services to send data to your n8n workflows in real-time. When an event occurs in another app, it can trigger your workflow automatically.

## Creating a Webhook in n8n

1. Add a **Webhook** node to your workflow
2. Configure the webhook:
   - Path: `/webhook/my-endpoint`
   - Method: POST (or GET, PUT, DELETE)
   - Authentication: Optional
3. Copy the webhook URL
4. Test the webhook

## Example Use Cases

- Receive form submissions
- Process payment notifications
- Handle GitHub events
- Monitor social media mentions

## Security Best Practices

Always secure your webhooks:

- Use authentication headers
- Validate incoming data
- Use HTTPS in production
- Implement rate limiting

## Testing Webhooks

Use tools like:
- Postman
- cURL
- HTTPie
- Online webhook testers

Start building webhook-powered workflows today!',
  false,
  true,
  'Intermediate',
  ARRAY['webhooks', 'api', 'integration', 'intermediate'],
  'n8n Webhooks Tutorial - Complete Guide',
  'Master webhooks in n8n. Learn to create, secure, and test webhook-triggered workflows.',
  6,
  NOW()
),
(
  'advanced-n8n-functions',
  'Advanced Function Nodes in n8n',
  'Unlock the full power of n8n with custom JavaScript in Function nodes. Premium tutorial.',
  '# Advanced Function Nodes in n8n

Function nodes allow you to write custom JavaScript to process and transform data in your workflows. This advanced tutorial covers everything you need to master Function nodes.

## Why Use Function Nodes?

Function nodes provide unlimited flexibility:

- Transform complex data structures
- Implement custom business logic
- Integrate with external libraries
- Handle edge cases

## Function Node Basics

```javascript
// Access input data
const items = $input.all();

// Process each item
const results = items.map(item => {
  return {
    json: {
      // Your transformed data
      processed: true,
      original: item.json
    }
  };
});

return results;
```

## Advanced Patterns

### Working with APIs

```javascript
const axios = require(''axios'');

const response = await axios.get(''https://api.example.com/data'');
return [{ json: response.data }];
```

### Data Transformation

```javascript
const transformed = $input.all().map(item => ({
  json: {
    id: item.json.id,
    name: item.json.firstName + '' '' + item.json.lastName,
    email: item.json.email.toLowerCase()
  }
}));

return transformed;
```

## Best Practices

1. Always return an array
2. Use error handling
3. Keep functions focused
4. Comment your code
5. Test thoroughly

## Real-World Examples

This premium tutorial includes:
- 15+ real-world examples
- Code templates
- Video explanations
- Downloadable workflows

Upgrade to premium to access the full content!',
  true,
  true,
  'Advanced',
  ARRAY['advanced', 'javascript', 'functions', 'premium'],
  'Advanced n8n Function Nodes - Master JavaScript in Workflows',
  'Learn advanced Function node techniques in n8n. Write powerful custom JavaScript for workflow automation.',
  15,
  NOW()
);

-- Add more sample articles as needed
