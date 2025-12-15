# Quick Reference: Linking Frontend to Backend

## TL;DR - 2 Steps to Link

### Step 1: Set Backend URL in Vercel Frontend

**Vercel Dashboard** → **Settings** → **Environment Variables** → **Add:**
```
Key:   VITE_API_URL
Value: https://your-backend.onrender.com/api
       (or https://your-backend.railway.app/api)
```

Then **Redeploy** frontend.

---

### Step 2: Set Frontend URL in Backend (Render/Railway)

**Render/Railway Dashboard** → **Environment Variables** → **Add/Update:**
```
Key:   FRONTEND_URL
Value: https://your-frontend.vercel.app
```

Then **Redeploy** backend.

---

## Visual Flow

```
┌─────────────────┐                    ┌─────────────────┐
│  Frontend       │                    │  Backend        │
│  (Vercel)       │                    │  (Render/       │
│                 │                    │   Railway)      │
├─────────────────┤                    ├─────────────────┤
│ Environment:    │                    │ Environment:    │
│ VITE_API_URL =  │──API Calls───────►│ FRONTEND_URL =  │
│ https://backend │                    │ https://frontend│
│ .onrender.com/  │◄──Responses───────│ .vercel.app     │
│ api             │                    │                 │
└─────────────────┘                    └─────────────────┘
```

---

## Important Notes

✅ **Frontend URL must include `/api`**: `https://backend.com/api`  
✅ **Backend URL should NOT include `/api`**: `https://frontend.vercel.app`  
✅ **Both must use `https://`** (not `http://`)  
✅ **No trailing slashes** after `/api` or domain

---

## Quick Checklist

- [ ] Backend deployed? → Get backend URL
- [ ] Set `VITE_API_URL` in Vercel? → `https://backend.com/api`
- [ ] Frontend deployed? → Get frontend URL  
- [ ] Set `FRONTEND_URL` in backend? → `https://frontend.vercel.app`
- [ ] Both redeployed? → Test connection

---

## Still Having Issues?

See `LINK_FRONTEND_TO_BACKEND.md` for detailed troubleshooting.

