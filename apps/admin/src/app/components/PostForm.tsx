"use client";

import ReactMarkdown from "react-markdown";
import { useState, useRef, useEffect } from "react";
import remarkGfm from "remark-gfm";

// props type for post form component
type Post = {
  title: string;
  description: string;
  content: string;
  tags: string;
  imageUrl: string;
  category?: string;
};

export default function PostForm({
  initialData,
  action,
}: {
  initialData?: Post;
  action: string;
}) {
  // Stores form input values
  const [form, setForm] = useState({
    title: "",
    description: "",
    content: "",
    tags: "",
    imageUrl: "",
    category: "",
  });
  // Stores validation errors
  const [errors, setErrors] = useState<string[]>([]);
  // Toggles markdown preview
  const [preview, setPreview] = useState(false);
  // Shows success message
  const [success, setSuccess] = useState("");

  // Used when editing post, pre-fills form with existing data
  // Runs when initialData changes (e.g. when loading post to edit)
  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title,
        description: initialData.description,
        content: initialData.content,
        tags: initialData.tags,
        imageUrl: initialData.imageUrl,
        category: initialData.category || "",
      });
    }
  }, [initialData]);

  // Sets current cursor position in context
  // Runs when opening/closing preview
  useEffect(() => {
    if (!preview && textareaRef.current) {
      textareaRef.current.focus();
      textareaRef.current.setSelectionRange(
        cursorPos.current, // starting position of cursor
        cursorPos.current // ending position of cursor (same as start for no selection)
      );
    }
  }, [preview]);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const cursorPos = useRef<number>(0);

  function validate() {
    const errs: string[] = [];

    if (!form.title.trim()) errs.push("Title is required");

    if (!form.description.trim()) {
      errs.push("Description is required");
    } else if (form.description.length > 200) {
      errs.push("Description is too long. Maximum is 200 characters");
    }

    if (!form.content.trim()) errs.push("Content is required");

    if (!form.imageUrl.trim()) {
      errs.push("Image URL is required");
    } else {
      try {
        new URL(form.imageUrl);
      } catch {
        errs.push("This is not a valid URL");
      }
    }

    if (!form.tags.trim()) {
      errs.push("At least one tag is required");
    }

    setErrors(errs);
    return errs.length === 0;
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Save cursor position when switching between text area and markdown preview
  function togglePreview() {
    if (!preview && textareaRef.current) {
      cursorPos.current = textareaRef.current.selectionStart || 0;
    }

    setPreview((prev) => !prev);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!validate()) {
      setSuccess("");
      return;
    }

    const res = await fetch(action, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      setErrors([]);
      setSuccess("Post updated successfully");
    } else {
      setSuccess("");
      setErrors(["Failed to create post"]);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="p-8 max-w-xl mx-auto space-y-4">

      {errors.length > 0 && (
        <div className="text-red-600">
          <p>Please fix the errors before saving</p>
          <ul>
            {errors.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>
      )}

      {success && <p className="text-green-600">{success}</p>}

      <label htmlFor="title">Title</label>
      <input
        id="title"
        name="title"
        value={form.title}
        onChange={handleChange}
        className="admin-input"
      />

      <label htmlFor="category">Category</label>
      <input
        id="category"
        name="category"
        value={form.category}
        onChange={handleChange}
        className="admin-input"
      />

      <label htmlFor="description">Description</label>
      <textarea
        id="description"
        name="description"
        value={form.description}
        onChange={handleChange}
        className="admin-textarea"
      />

      <label htmlFor="content" className="block mt-2">
        Content
      </label>

      <button
        type="button"
        onClick={togglePreview}
        className="admin-btn block"
      >
        {/* Switch preview mode on or off */}
        {preview ? "Close Preview" : "Preview"} 
      </button>

      {/* If preview off, user can edit content, else show rendered markdown preview*/}
      {!preview ? (
        <textarea
          id="content"
          name="content"
          ref={textareaRef}
          value={form.content}
          onChange={handleChange}
          className="admin-textarea"
        />
      ) : (
        <div
          data-testid="content-preview"
          data-test-id="content-preview"
          className="border p-4 rounded"
        >
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {form.content}
          </ReactMarkdown>
        </div>
      )}

      <label htmlFor="tags">Tags</label>
      <input
        id="tags"
        name="tags"
        value={form.tags}
        onChange={handleChange}
        className="admin-input"
      />

      <label htmlFor="imageUrl">Image URL</label>
      <input
        id="imageUrl"
        name="imageUrl"
        value={form.imageUrl}
        onChange={handleChange}
        className="admin-input"
      />

      <img
        data-testid="image-preview"
        data-test-id="image-preview"
        src={form.imageUrl || "https://via.placeholder.com/150"}
        alt="preview"
        className="w-full max-h-80 object-cover rounded"
      />

      <button type="submit" className="admin-btn">
        Save
      </button>
    </form>
  );
}


/* - Database version - to be implemented in future update
"use client";

import { useState, useRef } from "react";

interface PostFormProps {
  action: string;
  method?: "POST" | "PUT";
  initialData?: {
    title: string;
    description: string;
    content: string;
    tags?: string;
    imageUrl: string;
  };
}

export default function PostForm({ action, method = "POST", initialData }: PostFormProps) {
  const [form, setForm] = useState({
    title: initialData?.title || "",
    description: initialData?.description || "",
    content: initialData?.content || "",
    tags: initialData?.tags || "",
    imageUrl: initialData?.imageUrl || "",
  });

  const [errors, setErrors] = useState<string[]>([]);
  const [preview, setPreview] = useState(false);

  const descRef = useRef<HTMLTextAreaElement | null>(null);
  const cursorPos = useRef<number>(0);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const errs: string[] = [];

    if (!form.title.trim()) errs.push("Title is required");
    if (!form.description.trim()) errs.push("Description is required");
    if (form.description.length > 200) errs.push("Description must be under 200 characters");
    if (!form.content.trim()) errs.push("Content is required");
    if (!form.imageUrl.trim()) errs.push("Image URL is required");
    else {
      try {
        new URL(form.imageUrl);
      } catch {
        errs.push("Image URL must be valid");
      }
    }

    setErrors(errs);
    return errs.length === 0;
  };

  const togglePreview = () => {
    if (!preview && descRef.current) {
      cursorPos.current = descRef.current.selectionStart;
    }
    setPreview(!preview);

    setTimeout(() => {
      if (!preview && descRef.current) {
        descRef.current.focus();
        descRef.current.setSelectionRange(cursorPos.current, cursorPos.current);
      }
    }, 0);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    if (!validate()) {
      e.preventDefault();
      return;
    }

    e.preventDefault();
    const res = await fetch(action, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) alert("Saved successfully!");
    else alert("Error saving post");
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 max-w-xl mx-auto space-y-4">
      {errors.length > 0 && (
        <div className="text-red-600">
          <ul>
            {errors.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
      </div>

      <div>
        {!preview ? (
          <textarea
            ref={descRef}
            name="description"
            placeholder="Description"
            maxLength={200}
            value={form.description}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        ) : (
          <div className="p-2 border rounded bg-gray-100 whitespace-pre-wrap">{form.description}</div>
        )}
        <button type="button" onClick={togglePreview} className="mt-1 px-2 py-1 bg-blue-500 text-white rounded">
          {preview ? "Close Preview" : "Preview"}
        </button>
      </div>

      <div>
        <textarea
          name="content"
          placeholder="Content (Markdown)"
          value={form.content}
          onChange={handleChange}
          className="w-full p-2 border rounded min-h-[150px]"
        />
      </div>

      <div>
        <input
          name="tags"
          placeholder="tag1, tag2"
          value={form.tags}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
      </div>

      <div>
        <input
          name="imageUrl"
          placeholder="Image URL"
          value={form.imageUrl}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        {form.imageUrl && (
          <img src={form.imageUrl} alt="preview" className="w-full max-h-80 object-cover mt-2 rounded" />
        )}
      </div>

      <button type="submit" className="px-4 py-2 bg-green-500 text-white rounded">
        Save
      </button>
    </form>
  );
}
*/