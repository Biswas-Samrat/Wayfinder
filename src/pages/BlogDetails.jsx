import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import blogs from "../data/blogs";
import BlogHero from "../components/pages/blog-details/BlogHero";
import ArticleContent from "../components/pages/blog-details/ArticleContent";

function BlogDetails() {
  const { slug } = useParams();
  const blog = blogs.find((item) => item.slug === slug);

  if (!blog) {
    return (
      <>
        <Helmet>
          <title>Article not found | The Business Wayfinder</title>
        </Helmet>
        <BlogHero
          title="Article not found"
          description="The selected insight is not available in the initial placeholder content."
        />
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>{blog.title} | The Business Wayfinder</title>
        <meta name="description" content={blog.description} />
      </Helmet>
      <BlogHero title={blog.title} description={blog.description} />
      <ArticleContent blog={blog} />
    </>
  );
}

export default BlogDetails;
