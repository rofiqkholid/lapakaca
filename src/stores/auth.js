import { defineStore } from "pinia";
import { auth, db } from "../firebase/firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut
} from "firebase/auth";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null,
    userData: null,
    loading: false
  }),

  actions: {
    async register(email, password) {
      await createUserWithEmailAndPassword(auth, email, password);
    },

    async login(email, password) {
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      this.user = userCred.user;
      await this.fetchUserData(userCred.user.uid);
    },

    async logout() {
      await signOut(auth);
      this.user = null;
      this.userData = null;
    },

    setUser(user) {
      this.user = user;
    },

    async fetchUserData(uid) {
      if (!uid) return;

      this.loading = true;
      try {
        const userDoc = await getDoc(doc(db, "users", uid));
        if (userDoc.exists()) {
          this.userData = { id: userDoc.id, ...userDoc.data() };
        } else {
          // Create default user data if doesn't exist
          const defaultData = {
            email: this.user?.email || "",
            name: "",
            phone: "",
            address: "",
            createdAt: new Date().toISOString()
          };
          await setDoc(doc(db, "users", uid), defaultData);
          this.userData = { id: uid, ...defaultData };
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      } finally {
        this.loading = false;
      }
    },

    async updateUserProfile(profileData) {
      if (!this.user?.uid) throw new Error("No user logged in");

      this.loading = true;
      try {
        await updateDoc(doc(db, "users", this.user.uid), {
          ...profileData,
          updatedAt: new Date().toISOString()
        });

        // Refresh user data
        await this.fetchUserData(this.user.uid);
        return true;
      } catch (error) {
        console.error("Error updating profile:", error);
        throw error;
      } finally {
        this.loading = false;
      }
    }
  }
});
