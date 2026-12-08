package handler

import (
 "encoding/json"
 "net/http"
 "strings"
)

type response map[string]any
func Handler(w http.ResponseWriter,r *http.Request){w.Header().Set("Content-Type","application/json; charset=utf-8");w.Header().Set("Cache-Control","no-store");if r.Method==http.MethodOptions{w.WriteHeader(http.StatusNoContent);return};if r.Method!=http.MethodGet&&r.Method!=http.MethodPost{w.WriteHeader(http.StatusMethodNotAllowed);json.NewEncoder(w).Encode(response{"ok":false,"error":"method_not_allowed"});return};if strings.HasSuffix(r.URL.Path,"/health"){json.NewEncoder(w).Encode(response{"ok":true,"service":"pixel-forge-api","version":"1.0.0"});return};if r.Method==http.MethodPost{var payload map[string]any;if err:=json.NewDecoder(http.MaxBytesReader(w,r.Body,1<<20)).Decode(&payload);err!=nil{w.WriteHeader(http.StatusBadRequest);json.NewEncoder(w).Encode(response{"ok":false,"error":"invalid_json"});return};json.NewEncoder(w).Encode(response{"ok":true,"valid":true,"keys":len(payload)});return};json.NewEncoder(w).Encode(response{"ok":true,"service":"pixel-forge-api","routes":[]string{"/api/pixel_forge/health","POST /api/pixel_forge"}})}
