import React, { useState, useEffect } from "react";
import { api, getUser } from "../api";

function Community() {
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState("");
  const me = getUser();
  const load = () => api("/posts").then(setPosts).catch(e => alert(e.message));
  useEffect(() => { load(); }, []);
  const send = (path, method, body) => api(path, method, body).then(load).catch(e => alert(e.message));

  return (
    <section className="section community-page">
      <h1>Travel Community</h1>
      <div className="post-create">
        <h3>Share Your Travel Story</h3>
        <textarea value={text} onChange={e => setText(e.target.value)} />
        <button onClick={() => text.trim() && send("/posts", "POST", { title: text.slice(0, 50), content: text }).then(() => setText(""))}>Create Post</button>
      </div>
      {posts.map(p => (
        <article className="post-card" key={p._id}>
          <h3>👤 {p.author?.name}</h3>
          <p>{p.content}</p>
          {me && me.id === p.author?._id && <>
            <button onClick={() => { const content = window.prompt("Edit post", p.content); if (content) send("/posts/" + p._id, "PUT", { content }); }}>Edit</button>
            <button onClick={() => window.confirm("Delete?") && send("/posts/" + p._id, "DELETE")}>Delete</button>
          </>}
          {p.comments?.map(c => <p key={c._id}><b>{c.userName}:</b> {c.text}</p>)}
          <button onClick={() => { const t = window.prompt("Comment"); if (t) send("/posts/" + p._id + "/comments", "POST", { text: t }); }}>Comment</button>
        </article>
      ))}
    </section>
  );
}

// COMMUNITY BANNER
function CommunityBanner({ go }) {
  return (
    <section className="community-banner">
      <h2>Share Your Travel Story</h2>
      <p>Connect, share & inspire other travelers.</p>

      <button onClick={() => go("Community")}>
        Join Community
      </button>
    </section>
  );
}


// EXPORT BOTH COMPONENTS
export { Community, CommunityBanner };


