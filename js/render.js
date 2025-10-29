function showGreeting(personName) {
    if (!personName) {
        return "Hello! Welcome to my portfolio!";
    }

    return "Hello, my name is " + personName + "! Welcome to my portfolio!";
}

function renderNavigation() {
    var $navList = $("#navList");

    if (!$navList.length) {
        return;
    }

    $navList.empty();

    $.each(navItems, function (_index, navItem) {
        $("<li>")
            .addClass("nav-item")
            .append(
                $("<a>")
                    .addClass("nav-link")
                    .attr("href", navItem.target)
                    .text(navItem.text)
            )
            .appendTo($navList);
    });
}

function renderGreeting() {
    var $greetingMessage = $("#greetingMessage");

    if ($greetingMessage.length) {
        $greetingMessage.text(showGreeting(portfolioOwnerName));
    }
}

function renderResumeDownloads() {
    var $resumeDownloadCountElement = $("#resumeDownloadCount");

    if ($resumeDownloadCountElement.length) {
        $resumeDownloadCountElement.text(
            "Downloads: " + resumeDownloadCount
        );
    }
}

function renderSkills() {
    var $skillsList = $("#skillsList");

    if (!$skillsList.length) {
        return;
    }

    $skillsList.empty();

    $.each(skills, function (index, skill) {
        var $skillItem = $("<li>")
            .addClass(
                "badge text-bg-secondary rounded-pill px-3 py-2 d-inline-flex align-items-center gap-2"
            )
            .attr("data-index", index)
            .append($("<span>").addClass("skill-name").text(skill))
            .append(
                $("<button>")
                    .attr("type", "button")
                    .addClass("btn btn-sm btn-light edit-skill")
                    .text("Edit")
            )
            .append(
                $("<button>")
                    .attr("type", "button")
                    .addClass("btn btn-sm btn-danger delete-skill")
                    .text("Delete")
            )
            .hide();

        $skillsList.append($skillItem);
        $skillItem.fadeIn();
    });
}

function renderProjects() {
    var $projectsList = $("#projectsList");

    if (!$projectsList.length) {
        return;
    }

    var today = new Date();
    today.setHours(0, 0, 0, 0);

    $projectsList.empty();

    $.each(projects, function (_index, project) {
        var projectDeadline = new Date(project.deadline);
        var isOngoing = projectDeadline.getTime() >= today.getTime();
        var statusText = isOngoing ? "Ongoing" : "Completed";
        var statusClass = isOngoing ? "bg-warning text-dark" : "bg-success";

        var $card = $("<div>")
            .addClass("card h-100 bg-light text-dark shadow-sm border-0 rounded-4");

        var $mediaWrapper = $("<div>").addClass("position-relative");

        if (project.imageSrc) {
            $("<img>")
                .addClass("card-img-top rounded-top-4")
                .attr("src", project.imageSrc)
                .attr("alt", project.imageAlt)
                .appendTo($mediaWrapper);
        } else {
            $("<div>")
                .addClass(
                    "card-img-top rounded-top-4 bg-secondary-subtle d-flex align-items-center justify-content-center text-muted"
                )
                .css("min-height", "200px")
                .text(project.title)
                .appendTo($mediaWrapper);
        }

        $("<span>")
            .addClass(
                "badge " + statusClass + " position-absolute top-0 start-0 m-3"
            )
            .text(statusText)
            .appendTo($mediaWrapper);

        $mediaWrapper.appendTo($card);

        var $cardBody = $("<div>").addClass("card-body p-4 p-lg-5");

        $("<h3>")
            .addClass("card-title h5 fw-semibold")
            .text(project.title)
            .appendTo($cardBody);

        var formattedDeadline = projectDeadline.toLocaleDateString(undefined, {
            year: "numeric",
            month: "long",
            day: "2-digit",
        });

        var $deadlineParagraph = $("<p>")
            .addClass("card-text text-muted mb-3")
            .append($("<strong>").text("Deadline: "))
            .append($("<span>").text(formattedDeadline));

        $cardBody.append($deadlineParagraph);

        $("<p>")
            .addClass("card-text mb-0")
            .text(project.description)
            .appendTo($cardBody);

        $card.append($cardBody);

        $("<div>")
            .addClass("col-12 col-md-6 col-lg-4")
            .append($card)
            .appendTo($projectsList);
    });
}

function renderExperience() {
    var $experienceCards = $("#experienceCards");

    if (!$experienceCards.length) {
        return;
    }

    $experienceCards.empty();

    $.each(experiences, function (_index, experience) {
        var $cardBody = $("<div>").addClass("card-body");

        $("<h3>")
            .addClass("card-title h4 fw-semibold mb-1")
            .text(experience.title)
            .appendTo($cardBody);

        var $subtitle = $("<p>")
            .addClass("card-subtitle mb-1 text-body");

        $subtitle
            .append($("<strong>").text(experience.company))
            .append(
                $("<span>")
                    .addClass("ms-1")
                    .text("- " + experience.location)
            );

        $cardBody.append($subtitle);

        $("<p>")
            .addClass("text-muted mb-3")
            .text(experience.dates)
            .appendTo($cardBody);

        var $bulletList = $("<ul>").addClass("mb-0 ps-3");

        $.each(experience.bullets, function (_bulletIndex, bullet) {
            $("<li>").text(bullet).appendTo($bulletList);
        });

        $cardBody.append($bulletList);

        $("<div>")
            .addClass("col")
            .append(
                $("<div>")
                    .addClass("card h-100 border-0 shadow-sm experience-card")
                    .append($cardBody)
            )
            .appendTo($experienceCards);
    });
}

function renderEducation() {
    var $educationTableBody = $("#educationTableBody");

    if (!$educationTableBody.length) {
        return;
    }

    $educationTableBody.empty();

    $.each(educationEntries, function (_index, entry) {
        var $row = $("<tr>")
            .append(
                $("<th>")
                    .attr("scope", "row")
                    .text(entry.institution)
            )
            .append($("<td>").text(entry.program))
            .append($("<td>").text(entry.years));

        $educationTableBody.append($row);
    });
}
