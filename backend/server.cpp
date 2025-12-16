#include <winsock2.h>
#include <iostream>
#include <fstream>
#include <sstream>
#include <vector>
#pragma comment(lib, "ws2_32.lib")

std::string readFile(const std::string& path) {
    std::ifstream file(path);
    std::stringstream buffer;
    buffer << file.rdbuf();
    return buffer.str();
}

std::string getQueryParam(const std::string& req, const std::string& key) {
    size_t pos = req.find(key + "=");
    if (pos == std::string::npos) return "";
    size_t end = req.find(" ", pos);
    return req.substr(pos + key.size() + 1, end - pos);
}


std::string getPostData(const std::string& req) {
    size_t pos = req.find("\r\n\r\n");
    if (pos != std::string::npos)
        return req.substr(pos + 4);
    return "";
}

std::vector<std::string> readLines(const std::string& path) {
    std::ifstream file(path);
    std::vector<std::string> lines;
    std::string line;
    while (getline(file, line)) lines.push_back(line);
    return lines;
}

void writeLines(const std::string& path, const std::vector<std::string>& lines) {
    std::ofstream file(path);
    for (auto& l : lines) file << l << "\n";
}
std::string lostItemsHTML(const std::string& keyword) {
    auto items = readLines("data/lost.txt");
    std::stringstream html;

    html << "<h2>Lost Items</h2><ul>";
    for (int i = 0; i < items.size(); i++) {
        if (!keyword.empty() && items[i].find(keyword) == std::string::npos)
            continue;

        // Split item string by &
        std::string display = items[i];
        std::string itemName, place, date, contact;

        size_t pos1 = display.find("item=");
        size_t pos2 = display.find("&place=");
        if (pos1 != std::string::npos && pos2 != std::string::npos)
            itemName = display.substr(pos1 + 5, pos2 - (pos1 + 5));

        pos1 = display.find("&place=");
        pos2 = display.find("&date=");
        if (pos1 != std::string::npos && pos2 != std::string::npos)
            place = display.substr(pos1 + 7, pos2 - (pos1 + 7));

        pos1 = display.find("&date=");
        pos2 = display.find("&contact=");
        if (pos1 != std::string::npos && pos2 != std::string::npos)
            date = display.substr(pos1 + 6, pos2 - (pos1 + 6));

        pos1 = display.find("&contact=");
        if (pos1 != std::string::npos)
            contact = display.substr(pos1 + 9);

        // Build card
        html << "<li>"
             << "<span><strong>Item:</strong> " << itemName << "<br>"
             << "<strong>Place:</strong> " << place << "<br>"
             << "<strong>Date:</strong> " << date << "<br>"
             << "<strong>Contact:</strong> " << contact << "</span>"
             << " <a href='/mark-found?id=" << i << "'>Mark as Found</a>"
             << " <a href='/delete-lost?id=" << i << "'> Delete</a>"
             << "</li>";
    }
    html << "</ul>";
    return html.str();
}


std::string foundItemsHTML(const std::string& keyword) {
    auto items = readLines("data/found.txt");
    std::stringstream html;

    html << "<h2>Found Items</h2><ul>";
    for (int i = 0; i < items.size(); i++) {
        if (!keyword.empty() && items[i].find(keyword) == std::string::npos)
            continue;

        std::string display = items[i];
        std::string itemName, place, date, contact;

        size_t pos1 = display.find("item=");
        size_t pos2 = display.find("&place=");
        if (pos1 != std::string::npos && pos2 != std::string::npos)
            itemName = display.substr(pos1 + 5, pos2 - (pos1 + 5));

        pos1 = display.find("&place=");
        pos2 = display.find("&date=");
        if (pos1 != std::string::npos && pos2 != std::string::npos)
            place = display.substr(pos1 + 7, pos2 - (pos1 + 7));

        pos1 = display.find("&date=");
        pos2 = display.find("&contact=");
        if (pos1 != std::string::npos && pos2 != std::string::npos)
            date = display.substr(pos1 + 6, pos2 - (pos1 + 6));

        pos1 = display.find("&contact=");
        if (pos1 != std::string::npos)
            contact = display.substr(pos1 + 9);

        html << "<li>"
             << "<span><strong>Item:</strong> " << itemName << "<br>"
             << "<strong>Place:</strong> " << place << "<br>"
             << "<strong>Date:</strong> " << date << "<br>"
             << "<strong>Contact:</strong> " << contact << "</span>"
             << " <a href='/delete-found?id=" << i << "'> Delete</a>"
             << "</li>";
    }
    html << "</ul>";
    return html.str();
}




int main() {
    WSADATA wsa;
    WSAStartup(MAKEWORD(2,2), &wsa);

    SOCKET server = socket(AF_INET, SOCK_STREAM, 0);

    sockaddr_in addr{};
    addr.sin_family = AF_INET;
    addr.sin_port = htons(8080);
    addr.sin_addr.s_addr = INADDR_ANY;

    bind(server, (sockaddr*)&addr, sizeof(addr));
    listen(server, 5);

    std::cout << "Server running at http://localhost:8080\n";

    while (true) {
        SOCKET client = accept(server, NULL, NULL);

        char buffer[8192] = {0};
        recv(client, buffer, sizeof(buffer), 0);
        std::string request(buffer);

        std::string content;

        if (request.find("GET / ") != std::string::npos) {
            content = readFile("../frontend/index.html");
        }
      else if (request.find("GET /lost") != std::string::npos) {
    std::string key = getQueryParam(request, "search");
    content = readFile("../frontend/lost.html") + lostItemsHTML(key);
}

else if (request.find("GET /found") != std::string::npos) {
    std::string key = getQueryParam(request, "search");
    content = readFile("../frontend/found.html") + foundItemsHTML(key);
}
        else if (request.find("GET /style.css") != std::string::npos) {
    content = readFile("../frontend/style.css");
}

        else if (request.find("POST /add-lost") != std::string::npos) {
            std::ofstream file("data/lost.txt", std::ios::app);
            file << getPostData(request) << "\n";
            file.close();
            content = "<h2>Added!</h2><a href='/lost'>Back</a>";
        }
       else if (request.find("GET /mark-found") != std::string::npos) {
    int id = stoi(request.substr(request.find("id=") + 3));
    auto lost = readLines("data/lost.txt");

    if (id >= 0 && id < lost.size()) {
        lost.erase(lost.begin() + id);
        writeLines("data/lost.txt", lost);
    }

    content = "<h2>✅ Lost item removed successfully!</h2><a href='/lost'>Back</a>";
}

        else if (request.find("POST /add-found") != std::string::npos) {

    std::string data = getPostData(request);

    std::ofstream file("data/found.txt", std::ios::app);
    file << data << "\n";
    file.close();

    content = "<h2>✅ Found Item Added!</h2><a href='/found'>Go Back</a>";
}
else if (request.find("GET /delete-lost") != std::string::npos) {
    int id = stoi(request.substr(request.find("id=") + 3));
    auto lost = readLines("data/lost.txt");
    if (id >= 0 && id < lost.size()) {
        lost.erase(lost.begin() + id);
        writeLines("data/lost.txt", lost);
    }
    content = "<h2>✅ Lost Item Deleted</h2><a href='/lost'>Back</a>";
}
else if (request.find("GET /delete-found") != std::string::npos) {
    int id = stoi(request.substr(request.find("id=") + 3));
    auto found = readLines("data/found.txt");
    if (id >= 0 && id < found.size()) {
        found.erase(found.begin() + id);
        writeLines("data/found.txt", found);
    }
    content = "<h2>✅ Found Item Deleted</h2><a href='/found'>Back</a>";
}


        else {
            content = "<h1>404</h1>";
        }
        std::string contentType = "text/html";
if (request.find(".css") != std::string::npos)
    contentType = "text/css";


        std::string response =
    "HTTP/1.1 200 OK\r\n"
    "Content-Type: " + contentType + "\r\n"
    "Content-Length: " + std::to_string(content.size()) + "\r\n\r\n" +
    content;

        send(client, response.c_str(), response.size(), 0);
        closesocket(client);
    }
}

