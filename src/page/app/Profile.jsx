import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import supabase from "../../config/supabase_client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPen, faPenAlt, faPenFancy, faPerson, faUserFriends } from "@fortawesome/free-solid-svg-icons";
import { faPooStorm } from "@fortawesome/free-solid-svg-icons";
import Aside from "../../components/Aside";


function Profile() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadProfile() {
      setLoading(true);
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) {
        setError(userError.message);
        setLoading(false);
        return;
      }

      if (!user) {
        setError("Please log in to view your profile.");
        setLoading(false);
        return;
      }

      setUser(user);

      const { data, error: profileError } = await supabase
        .from("profiles")
        .select("username, avatar_url")
        .eq("id", user.id)
        .single();

      if (profileError && profileError.details !== "Results contain 0 rows") {
        setError(profileError.message);
      } else {
        setProfile(data || null);
      }

      setLoading(false);
    }

    loadProfile();
  }, []);

  if (loading) {
    return <div>Loading profile…</div>;
  }

  if (error) {
    return (
      <div>
        <p>{error}</p>
        <Link to="/login">Go to login</Link>
      </div>
    );
  }

  const displayName = profile?.username || user?.email || "BopSquatch user";
  const avatarUrl =
    profile?.avatar_url ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=5a67d8&color=ffffff`;

  return (
    <main id="profile_main">
      <Aside />
      <section id="profile">
      <section id="profile_header">
        <img src={avatarUrl} alt="Profile avatar" id="profile_avatar" />
        <div>
          <h1>{displayName}</h1>
          <p>{user?.email}</p>
        </div>
      </section>

      <section id="profile_body">
        <h2>Your profile</h2>
        

        <div id="profile_cards">
          <div>
            <h3>Next step</h3>
            <p>
              Build a post upload .
            </p>
          </div>
          <div>
            <h3>Connected account</h3>
            <p>{user?.email}</p>
          </div>
        </div>
        </section>
        </section>
    </main>
  );
}

export default Profile;
