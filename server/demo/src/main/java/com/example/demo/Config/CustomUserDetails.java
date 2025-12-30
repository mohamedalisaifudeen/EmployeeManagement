package com.example.demo.Config;


import com.example.demo.model.User;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.Collections;

public class CustomUserDetails implements UserDetails {
    private User user;

    public CustomUserDetails(User user){
        this.user=user;
    }

    public Collection<? extends GrantedAuthority> getAuthorities(){
        return Collections.singleton(
                new SimpleGrantedAuthority("ROLE_"+user.getRoleType())
        );
    }

    @Override
    public String getPassword() {
      return  this.user.getPassword();
    }

    public String getUsername(){
        return this.user.getUsernme();
    }
    public boolean isAccountNonExpired(){
        return true;
    }

    public boolean isAccountNonLocked(){
        return true;
    }

    public boolean isCredentialsNonExpired(){
        return true;
    }

    public boolean isEnabled(){
        return true;
    }
}
