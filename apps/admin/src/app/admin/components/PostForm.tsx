/* - Best one so far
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
  */
/* - Best working version so far
"use client";

import { useState } from "react";

interface PostFormProps {
  action: string;
  method: "POST" | "PUT";
  initialData?: {
    title: string;
    description: string;
    content: string;
    tags?: string;
    imageUrl: string;
  };
}

export default function PostForm({ action, initialData }: PostFormProps) {
  const [form, setForm] = useState({
    title: initialData?.title || "",
    description: initialData?.description || "",
    content: initialData?.content || "",
    tags: initialData?.tags || "",
    imageUrl: initialData?.imageUrl || "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch(action, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      alert("Saved successfully!");
    } else {
      alert("Error saving post");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" placeholder="Title" value={form.title} onChange={handleChange} />
      <input name="description" placeholder="Description" value={form.description} onChange={handleChange} />
      <textarea name="content" placeholder="Content" value={form.content} onChange={handleChange} />
      <input name="tags" placeholder="Tags" value={form.tags} onChange={handleChange} />
      <input name="imageUrl" placeholder="Image URL" value={form.imageUrl} onChange={handleChange} />
      <button type="submit">Save</button>
    </form>
  );
}
*/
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
