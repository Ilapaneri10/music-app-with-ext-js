package com.musicapp.controller;

import com.musicapp.dto.SongCreateRequest;
import com.musicapp.dto.SongUpdateRequest;
import com.musicapp.model.Song;
import com.musicapp.repository.SongRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/songs")
public class SongController {

    private final SongRepository songRepository;

    @Autowired
    public SongController(SongRepository songRepository) {
        this.songRepository = songRepository;
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Song> createSong(@RequestBody SongCreateRequest songCreateRequest) {
        Song newSong = new Song();
        newSong.setTitle(songCreateRequest.getTitle());
        newSong.setArtist(songCreateRequest.getArtist());
        newSong.setYear(songCreateRequest.getYear());

        Song savedSong = songRepository.save(newSong);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedSong);
    }

    @GetMapping
    public ResponseEntity<List<Song>> getAllSongs() {
        List<Song> songs = songRepository.findAll();
        return ResponseEntity.ok(songs);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Song> updateSong(@PathVariable("id") Long id, @RequestBody SongUpdateRequest songUpdateRequest) {
        Song song = songRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Song not found"));

        song.setTitle(songUpdateRequest.getTitle());
        song.setArtist(songUpdateRequest.getArtist());
        song.setYear(songUpdateRequest.getYear());

        Song updatedSong = songRepository.save(song);
        return ResponseEntity.ok(updatedSong);
    }

    @PostMapping("/delete-batch")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteSongs(@RequestBody List<Long> ids) {
        songRepository.deleteAllById(ids);
        return ResponseEntity.noContent().build();
    }
}
