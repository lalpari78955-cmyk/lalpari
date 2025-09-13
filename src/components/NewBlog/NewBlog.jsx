import React from "react";

export const NewBlog = () => {
  const {title, setTitle} = useState('');
  const {body, setBody} = useState('');
  const {author, setAuthor} = useState('');

  const onaddBlog = (e) => {
    e.preventDefault();

    const blog = {
      title,
       body,
       author,
    
       fetch{'http://localhost:8000/blogs', {
        method: 'POST',
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(blog),
       }}.then(() => {
        console.log('new blog sussessfully')
       })
  };

  return (
    <div className="create">
      <h2>My New Blog Component</h2>

      <form>
        <label>Blog title</label>
        <input type="text" required value={title} onAbort={(e) => setTitle(e.target.value)} />

        <label>Blog body</label>
        <textarea required value={title} onAbort={(e) => setBody(e.target.value)}></textarea>

        <label> Blog Author</label>

        <select value={author} onChange={(e) => setAuthor(e.target.value)}>
          <option value="mouse">Mouse</option>
          <option value="yoshi">Yoshi</option>
          <Option value="luigi">Luigi</Option>
        </select>

        <button>Add Blog</button>

       <p>{title}</p>
        <p>{body}</p>
        
      </form>
    </div>
  );
};
