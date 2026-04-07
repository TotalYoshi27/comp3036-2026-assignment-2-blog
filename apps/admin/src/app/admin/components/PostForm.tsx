"use client";

import { useState, useRef } from "react";

type Post = {
  title: string;
  description: string;
  content: string;
  tags: string;
  imageUrl: string;
};

export default function PostForm({
  initialData,
  action,
}: {
  initialData?: Post;
  action: string;
}) {
  const [form, setForm] = useState<Post>({
    title: initialData?.title || "",
    description: initialData?.description || "",
    content: initialData?.content || "",
    tags: initialData?.tags || "",
    imageUrl: initialData?.imageUrl || "",
  });

  const [errors, setErrors] = useState<string[]>([]);
  const [preview, setPreview] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const cursorPos = useRef<number>(0);

  // 🧪 VALIDATION
  function validate() {
    const errs: string[] = [];

    if (!form.title.trim()) errs.push("Title is required");
    if (!form.description.trim()) errs.push("Description is required");
    if (form.description.length > 200)
      errs.push("Description must be under 200 characters");
    if (!form.content.trim()) errs.push("Content is required");
    if (!form.imageUrl.trim()) errs.push("Image URL is required");

    try {
      new URL(form.imageUrl);
    } catch {
      errs.push("Image URL must be valid");
    }

    setErrors(errs);
    return errs.length === 0;
  }

  // 📝 HANDLE CHANGE
  function handleChange(e: React.ChangeEvent<any>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // 🔍 PREVIEW TOGGLE
  function togglePreview() {
    if (!preview && textareaRef.current) {
      cursorPos.current = textareaRef.current.selectionStart;
    }

    setPreview(!preview);

    // restore cursor when closing
    setTimeout(() => {
      if (textareaRef.current && !preview) {
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(
          cursorPos.current,
          cursorPos.current
        );
      }
    }, 0);
  }

  // 🚀 SUBMIT
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    if (!validate()) {
      e.preventDefault();
    }
  }

  return (
    /*
    <form method="POST" action={action} onSubmit={handleSubmit}>

      {errors.length > 0 && (
        <div style={{ color: "red" }}>
          <ul>
            {errors.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>
      )}


      <input
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
      />


      <textarea
        name="description"
        placeholder="Description"
        maxLength={200}
        value={form.description}
        onChange={handleChange}
      />


      <button type="button" onClick={togglePreview}>
        {preview ? "Close Preview" : "Preview"}
      </button>


      {!preview ? (
        <textarea
          ref={textareaRef}
          name="content"
          placeholder="Content (Markdown)"
          value={form.content}
          onChange={handleChange}
        />
      ) : (
        <div style={{ border: "1px solid #ccc", padding: "10px" }}>

          <pre>{form.content}</pre>
        </div>
      )}


      <input
        name="tags"
        placeholder="tag1, tag2"
        value={form.tags}
        onChange={handleChange}
      />


      <input
        name="imageUrl"
        placeholder="Image URL"
        value={form.imageUrl}
        onChange={handleChange}
      />


      {form.imageUrl && (
        <img
          src={form.imageUrl}
          alt="preview"
          style={{ width: "200px", display: "block" }}
        />
      )}

      <button type="submit">Save</button>
    </form>
    */
   <form method="POST" action={action} onSubmit={handleSubmit} className="p-8 max-w-xl mx-auto font-sans">
      {errors.length > 0 && (
        <div className="text-red-600 mb-4">
          <ul>
            {errors.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>
      )}

      <input
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
        className="admin-input text-xl font-semibold"
      />

      <textarea
        name="description"
        placeholder="Description"
        maxLength={200}
        value={form.description}
        onChange={handleChange}
        className="admin-textarea"
      />

      <button type="button" onClick={togglePreview} className="admin-btn mb-4">
        {preview ? "Close Preview" : "Preview"}
      </button>

      {!preview ? (
        <textarea
          ref={textareaRef}
          name="content"
          placeholder="Content (Markdown)"
          value={form.content}
          onChange={handleChange}
          className="admin-textarea min-h-[150px]"
        />
      ) : (
        <div className="border p-4 mb-4 bg-gray-100 dark:bg-gray-700 rounded">
          <pre>{form.content}</pre>
        </div>
      )}

      <input
        name="tags"
        placeholder="tag1, tag2"
        value={form.tags}
        onChange={handleChange}
        className="admin-input"
      />

      <input
        name="imageUrl"
        placeholder="Image URL"
        value={form.imageUrl}
        onChange={handleChange}
        className="admin-input"
      />

      {form.imageUrl && (
        <img src={form.imageUrl} alt="preview" className="w-full max-h-80 object-cover mb-4 rounded" />
      )}

      <button type="submit" className="admin-btn">Save</button>
    </form>

  );
}