package com.example.Backcabinet.dtos;

import com.example.Backcabinet.entities.Users;

import java.util.List;

public class UsersPageResponse {
    private List<Users> content;
    private int currentPage;
    private int totalPages;
    private long totalElements;

    public List<Users> getContent() {
        return content;
    }

    public UsersPageResponse setContent(List<Users> content) {
        this.content = content;
        return this;
    }

    public int getCurrentPage() {
        return currentPage;
    }

    public UsersPageResponse setCurrentPage(int currentPage) {
        this.currentPage = currentPage;
        return this;
    }

    public int getTotalPages() {
        return totalPages;
    }

    public UsersPageResponse setTotalPages(int totalPages) {
        this.totalPages = totalPages;
        return this;
    }

    public long getTotalElements() {
        return totalElements;
    }

    public UsersPageResponse setTotalElements(long totalElements) {
        this.totalElements = totalElements;
        return this;
    }
}
