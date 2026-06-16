# example-app-router

An example that showcases basic usage of `next-intl` with the App Router, including internationalized routing.

[Demo](https://next-intl-example-app-router.vercel.app/)

## Deploy your own

By deploying to [Vercel](https://vercel.com), you can check out the example in action. Note that you'll be prompted to create a new GitHub repository as part of this, allowing you to make subsequent changes.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/amannn/next-intl/tree/main/examples/example-app-router)




deploy structure:

``` typescript
// docker setting
{
"insecure-registries" : ["https://docker.arvancloud.ir"],
"registry-mirrors": ["https://docker.arvancloud.ir"]
}
```

*** Revalidate route ***
api:POST https://your-domain.com/api/revalidate

> Clustered / multi-replica note: on-demand revalidation relies on a shared
> incremental cache. Set `REDIS_URL` (and optionally `REDIS_KEY_PREFIX`) so a
> single revalidate request propagates to every cluster worker and pod. Without
> `REDIS_URL` each instance falls back to its own in-memory cache and
> revalidation only affects the instance that handled the request.

## all product
{
  "type": "all",
  "secret": "YOUR_SECRET"
}
## single product
{
  "type": "product",
  "slug": "my-product-slug",
  "secret": "YOUR_SECRET"
}




## docker build -t nexttest:1.0.0 .
## docker run -p 3000:3000 nexttest:1.0.0
## docker login repo.baroholdinghub.com
## docker tag nexttest:1.0.0 repo.baroholdinghub.com/repository/docker-hosted/nexttest:1.0.0
## docker push repo.baroholdinghub.com/repository/docker-hosted/nexttest:1.0.0
** change tag name  and  change on colify after that deploy button **
