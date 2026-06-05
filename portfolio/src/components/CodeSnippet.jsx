import { useState, useEffect } from "react";

const snippets = {
  "Full-Stack eCommerce Platform": {
    language: "java",
    filename: "SecurityConfig.java",
    code: `@Configuration
@EnableWebSecurity
public class SecurityConfig {
    
    @Bean
    public SecurityFilterChain filterChain(
            HttpSecurity http) throws Exception {
        return http
            .csrf(csrf -> csrf.disable())
            .sessionManagement(s -> s
                .sessionCreationPolicy(STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/auth/**")
                .permitAll()
                .anyRequest().authenticated())
            .addFilterBefore(jwtFilter, 
                UsernamePasswordAuth.class)
            .build();
    }
}`,
  },
  "ResumeLens – AI Resume Analyzer": {
    language: "python",
    filename: "analyzer.py",
    code: `async def analyze_resume(doc_id: str):
    doc = await db.documents.find_one(
        {"_id": ObjectId(doc_id)})
    
    await update_status(doc_id, "converting")
    images = convert_from_path(doc["path"])
    
    await update_status(doc_id, "analyzing")
    response = await client.generate_content(
        model="gemini-2.5-flash",
        contents=[img for img in images],
        config={"system": ATS_PROMPT}
    )
    
    await update_status(doc_id, "processed")
    await db.documents.update_one(
        {"_id": ObjectId(doc_id)},
        {"$set": {"result": response.text}}
    )`,
  },
};

export default function CodeSnippet({ projectTitle, isVisible, onClose }) {
  const [displayedCode, setDisplayedCode] = useState("");
  const snippet = snippets[projectTitle];

  useEffect(() => {
    if (!isVisible || !snippet) {
      setDisplayedCode("");
      return;
    }

    let index = 0;
    const code = snippet.code;
    const timer = setInterval(() => {
      if (index <= code.length) {
        setDisplayedCode(code.slice(0, index));
        index += 2; // type 2 chars at a time for speed
      } else {
        clearInterval(timer);
      }
    }, 15);

    return () => clearInterval(timer);
  }, [isVisible, projectTitle]);

  if (!snippet || !isVisible) return null;

  return (
    <div className="mt-4 rounded-lg overflow-hidden border border-navy-lighter bg-[#0d1117] animate-[fadeIn_0.3s_ease]">
      {/* Title bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-navy-light border-b border-navy-lighter">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
          </div>
          <span className="text-slate text-[10px] font-mono ml-2">
            {snippet.filename}
          </span>
        </div>
        <button
          onClick={onClose}
          className="text-slate hover:text-white-bright text-xs"
        >
          ✕
        </button>
      </div>
      {/* Code */}
      <pre className="p-4 overflow-x-auto text-[11px] leading-relaxed font-mono text-slate-light max-h-[250px]">
        <code>{displayedCode}<span className="inline-block w-1.5 h-3.5 bg-cyan animate-pulse ml-0.5" /></code>
      </pre>
    </div>
  );
}
