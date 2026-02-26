---
description: How to process, report, and fix a bug in the application
---

# Workflow: Handle Bug

Use this workflow to safely handle bugs reported by users or discovered during testing.

## Bug Severity Levels
- 🔴 **Critical:** Site is down, checkout is broken, payment is failing. **Requires immediate Hotfix.**
- 🟠 **High:** Major feature broken but an alternative exists (e.g., PIX works, Credit Card fails).
- 🟡 **Medium:** Visual bug or non-critical feature broken (e.g., search is slow, a button looks weird).
- 🟢 **Low:** Typos, minor alignment issues. Schedule for the next regular update.

---

## 1. Reproduce Bug [ ]
You cannot fix what you cannot see.
- [ ] Try to replicate the bug on your local machine (`npm run dev`).
- [ ] Note down the *exact* sequence of steps needed to cause the bug.
- [ ] Open the Browser Developer Tools (F12) > `Console` tab and look for red errors.

## 2. Identify Cause [ ]
Find the source of the problem.
- [ ] Check the local console terminal for server errors.
- [ ] If it only happens in production, check the **Vercel Logs** (Vercel Dashboard > Logs).
- [ ] Review recent commits (`git log`) to see if a recent change broke it.

## 3. Document (If not critical/urgent) [ ]
Create a record of the issue.
- [ ] Go to GitHub > Issues > New Issue.
- [ ] Write a clear title (e.g., "Botão de PIX não aparece no celular").
- [ ] Include the reproduction steps.
- [ ] Attach screenshots or video if it's a visual issue.
- [ ] Assign a severity label.

## 4. Fix Bug [ ]
- [ ] Make the necessary code changes locally.
- [ ] Test the fix locally.
- [ ] Try to break your fix (edge cases).

## 5. Deploy Fix [ ]
- [ ] Follow the standard `deploy.md` workflow.
- [ ] If this was a **Critical** bug, write "HOTFIX: [bug]" in your commit message.
- [ ] Go to the production site and verify the bug is genuinely gone.

## 6. Verify & Notify [ ]
- [ ] Close the GitHub Issue.
- [ ] If a customer reported this bug directly via WhatsApp or email, send them a polite message thanking them and confirming it's fixed!

### Bug Report Template (For GitHub)
```markdown
**Descrição do Erro:**
(O que está acontecendo de errado?)

**Passos para Reproduzir:**
1. Acessar a página X
2. Clicar no botão Y
3. Preencher o campo Z
4. Ver o erro

**Comportamento Esperado:**
(O que deveria acontecer?)

**Screenshots:**
(Anexe as imagens)
```
