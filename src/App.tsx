import { useRef } from "react";
import { Editor } from "@tinymce/tinymce-react";

// --- TinyMCE Core Imports ---
import "tinymce/tinymce";
import "tinymce/models/dom/model";
import "tinymce/themes/silver";
import "tinymce/icons/default";

// --- Plugins ---
import "tinymce/plugins/advlist";
import "tinymce/plugins/autolink";
import "tinymce/plugins/lists";
import "tinymce/plugins/link";
import "tinymce/plugins/image";
import "tinymce/plugins/charmap";
import "tinymce/plugins/preview";
import "tinymce/plugins/anchor";
import "tinymce/plugins/searchreplace";
import "tinymce/plugins/visualblocks";
import "tinymce/plugins/code";
import "tinymce/plugins/fullscreen";
import "tinymce/plugins/insertdatetime";
import "tinymce/plugins/media";
import "tinymce/plugins/table";
import "tinymce/plugins/wordcount";

function App() {
  const editorRef = useRef<any>(null);

  const handleShowContent = () => {
    const content = editorRef.current?.getContent();
    alert(content || "Editor is empty!");
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1 style={{ marginBottom: "1rem" }}>
        📝 TinyMCE 6.8.3 — React 19 + TypeScript (Self-Hosted)
      </h1>

      <Editor
        onInit={(_, editor) => {
          editorRef.current = editor;
          console.log("✅ TinyMCE Editor initialized successfully!");
        }}
        initialValue="<p>Start typing here...</p>"
        init={{
          height: 500,
          menubar: true,

          // ✅ Critical: Set base_url to prevent path resolution issues
          base_url: "/tinymce",
          suffix: ".min",

          plugins: [
            "advlist",
            "autolink",
            "lists",
            "link",
            "image",
            "charmap",
            "preview",
            "anchor",
            "searchreplace",
            "visualblocks",
            "code",
            "fullscreen",
            "insertdatetime",
            "media",
            "table",
            "wordcount",
          ],

          toolbar:
            " styles | formatselect | bold italic backcolor | " +
            "alignleft aligncenter alignright alignjustify | " +
            "bullist numlist outdent indent | removeformat | code | link",

          content_style:
            "body { font-family:Helvetica,Arial,sans-serif; font-size:14px; padding:10px }",

          // Optional Dark Mode
          skin: window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "oxide-dark"
            : "oxide",
          content_css: window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "default",

          // ✅ Prevent conflicts with browser extensions
          promotion: false,
          branding: false,
        }}
      />

      <button
        onClick={handleShowContent}
        style={{
          marginTop: "1.2rem",
          padding: "0.6rem 1.4rem",
          backgroundColor: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "6px",
          fontSize: "15px",
          cursor: "pointer",
        }}
      >
        Get Editor Content
      </button>
    </div>
  );
}

export default App;
